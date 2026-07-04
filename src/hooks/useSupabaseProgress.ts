import { useState, useEffect, useCallback } from 'react';
import { supabase, LessonProgress, QuizAttempt, PhishingAttempt, Module } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface UserStats {
  completedModules: number;
  totalModules: number;
  averageQuizScore: number;
  totalQuizAttempts: number;
  phishingScore: number | null;
  phishingAttempts: number;
  currentStreak: number;
  longestStreak: number;
}

interface ProgressData {
  modules: Module[];
  lessonProgress: LessonProgress[];
  stats: UserStats;
  quizAttempts: QuizAttempt[];
  phishingAttempts: PhishingAttempt[];
  loading: boolean;
  error: string | null;
}

export function useSupabaseProgress(): ProgressData & {
  saveLessonProgress: (lessonId: string, completed: boolean, quizScore?: number, quizTotal?: number) => Promise<boolean>;
  saveQuizAttempt: (lessonId: string, score: number, total: number, answers: Record<string, unknown>[]) => Promise<boolean>;
  savePhishingAttempt: (score: number, total: number, answers: Record<string, unknown>[]) => Promise<boolean>;
  getLessonProgress: (lessonId: string) => LessonProgress | null;
  getQuizScore: (lessonId: string) => number | null;
  getPhishingHighScore: () => number | null;
  refreshData: () => Promise<void>;
}

export function useSupabaseProgress() {
  const { user } = useAuth();
  const [state, setState] = useState<ProgressData>({
    modules: [],
    lessonProgress: [],
    stats: {
      completedModules: 0,
      totalModules: 0,
      averageQuizScore: 0,
      totalQuizAttempts: 0,
      phishingScore: null,
      phishingAttempts: 0,
      currentStreak: 0,
      longestStreak: 0,
    },
    quizAttempts: [],
    phishingAttempts: [],
    loading: true,
    error: null,
  });

  // Fetch all progress data
  const fetchData = useCallback(async () => {
    if (!user) {
      setState(prev => ({ ...prev, loading: false }));
      return;
    }

    try {
      setState(prev => ({ ...prev, loading: true, error: null }));

      // Fetch modules (public data)
      const { data: modulesData, error: modulesError } = await supabase
        .from('modules')
        .select('*')
        .order('order_index', { ascending: true });

      if (modulesError) throw modulesError;

      // Fetch user's lesson progress
      const { data: progressData, error: progressError } = await supabase
        .from('lesson_progress')
        .select('*')
        .eq('user_id', user.id);

      if (progressError) throw progressError;

      // Fetch user's quiz attempts
      const { data: quizData, error: quizError } = await supabase
        .from('quiz_attempts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (quizError) throw quizError;

      // Fetch user's phishing attempts
      const { data: phishingData, error: phishingError } = await supabase
        .from('phishing_demo_attempts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (phishingError) throw phishingError;

      // Calculate stats
      const modules = modulesData || [];
      const lessonProgress = progressData || [];
      const quizAttempts = quizData || [];
      const phishingAttempts = phishingData || [];

      const completedModules = lessonProgress.filter(p => p.completed && p.quiz_passed).length;
      const totalModules = modules.length;

      // Calculate average quiz score (from passed quizzes)
      const passedAttempts = quizAttempts.filter(a => a.passed);
      const averageQuizScore = passedAttempts.length > 0
        ? Math.round(passedAttempts.reduce((sum, a) => sum + a.percentage, 0) / passedAttempts.length)
        : 0;

      // Get latest phishing score
      const phishingScore = phishingAttempts.length > 0 ? phishingAttempts[0].percentage : null;

      // Calculate streak (days with activity)
      const { currentStreak, longestStreak } = calculateStreaks(lessonProgress);

      setState({
        modules,
        lessonProgress,
        stats: {
          completedModules,
          totalModules,
          averageQuizScore,
          totalQuizAttempts: quizAttempts.length,
          phishingScore,
          phishingAttempts: phishingAttempts.length,
          currentStreak,
          longestStreak,
        },
        quizAttempts,
        phishingAttempts,
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error('Error fetching progress data:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch progress',
      }));
    }
  }, [user]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Save lesson progress
  const saveLessonProgress = async (
    lessonId: string,
    completed: boolean,
    quizScore?: number,
    quizTotal?: number
  ): Promise<boolean> => {
    if (!user) return false;

    try {
      const passed = quizScore !== undefined && quizTotal !== undefined && quizScore >= Math.ceil(quizTotal * 0.7);

      const { error } = await supabase
        .from('lesson_progress')
        .upsert({
          user_id: user.id,
          lesson_id: lessonId,
          completed: completed || passed,
          quiz_score: quizScore ?? null,
          quiz_total: quizTotal ?? null,
          quiz_passed: passed,
          completed_at: completed || passed ? new Date().toISOString() : null,
        }, {
          onConflict: 'user_id,lesson_id',
        });

      if (error) throw error;

      await fetchData();
      return true;
    } catch (error) {
      console.error('Error saving lesson progress:', error);
      return false;
    }
  };

  // Save quiz attempt
  const saveQuizAttempt = async (
    lessonId: string,
    score: number,
    total: number,
    answers: Record<string, unknown>[]
  ): Promise<boolean> => {
    if (!user) return false;

    try {
      const percentage = Math.round((score / total) * 100);
      const passed = percentage >= 70;

      // Get attempt number
      const { data: existingAttempts } = await supabase
        .from('quiz_attempts')
        .select('id')
        .eq('user_id', user.id)
        .eq('lesson_id', lessonId);

      const attemptNumber = (existingAttempts?.length || 0) + 1;

      const { error } = await supabase
        .from('quiz_attempts')
        .insert({
          user_id: user.id,
          lesson_id: lessonId,
          score,
          total_questions: total,
          percentage,
          passed,
          answers,
          attempt_number: attemptNumber,
        });

      if (error) throw error;

      // Also update lesson progress
      await saveLessonProgress(lessonId, passed, score, total);

      return true;
    } catch (error) {
      console.error('Error saving quiz attempt:', error);
      return false;
    }
  };

  // Save phishing attempt
  const savePhishingAttempt = async (
    score: number,
    total: number,
    answers: Record<string, unknown>[]
  ): Promise<boolean> => {
    if (!user) return false;

    try {
      const percentage = Math.round((score / total) * 100);

      const { error } = await supabase
        .from('phishing_demo_attempts')
        .insert({
          user_id: user.id,
          score,
          total_scenarios: total,
          percentage,
          answers,
        });

      if (error) throw error;

      await fetchData();
      return true;
    } catch (error) {
      console.error('Error saving phishing attempt:', error);
      return false;
    }
  };

  // Get lesson progress helper
  const getLessonProgress = (lessonId: string): LessonProgress | null => {
    return state.lessonProgress.find(p => p.lesson_id === lessonId) || null;
  };

  // Get quiz score helper
  const getQuizScore = (lessonId: string): number | null => {
    const progress = getLessonProgress(lessonId);
    return progress?.quiz_score ?? null;
  };

  // Get phishing high score
  const getPhishingHighScore = (): number | null => {
    if (state.phishingAttempts.length === 0) return null;
    return Math.max(...state.phishingAttempts.map(a => a.percentage));
  };

  return {
    ...state,
    saveLessonProgress,
    saveQuizAttempt,
    savePhishingAttempt,
    getLessonProgress,
    getQuizScore,
    getPhishingHighScore,
    refreshData: fetchData,
  };
}

// Helper to calculate streaks
function calculateStreaks(progress: LessonProgress[]): { currentStreak: number; longestStreak: number } {
  const completedDates = progress
    .filter(p => p.completed_at)
    .map(p => new Date(p.completed_at!).toDateString())
    .filter((date, index, arr) => arr.indexOf(date) === index) // unique dates
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime()); // descending

  if (completedDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  let currentStreak = 1;
  let longestStreak = 1;

  for (let i = 1; i < completedDates.length; i++) {
    const prevDate = new Date(completedDates[i - 1]);
    const currDate = new Date(completedDates[i]);
    const diffDays = Math.round((prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      break;
    }
  }

  // Check if current streak is still active (last activity was today or yesterday)
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  if (completedDates[0] !== today && completedDates[0] !== yesterday) {
    currentStreak = 0;
  }

  return { currentStreak, longestStreak };
}
