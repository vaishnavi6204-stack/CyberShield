import { useState, useEffect, useCallback } from 'react';

export interface LessonProgress {
  completed: boolean;
  quizScore: number | null;
  quizPassed: boolean;
}

export interface UserProgress {
  completedLessons: Record<string, LessonProgress>;
  totalScore: number;
  quizzesTaken: number;
}

const STORAGE_KEY = 'cybershield_progress';

const defaultProgress: UserProgress = {
  completedLessons: {},
  totalScore: 0,
  quizzesTaken: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    if (typeof window === 'undefined') return defaultProgress;

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultProgress;
      }
    }
    return defaultProgress;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress(prev => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: {
          ...prev.completedLessons[lessonId],
          completed: true,
        },
      },
    }));
  }, []);

  const saveQuizScore = useCallback((lessonId: string, score: number, totalQuestions: number) => {
    const passed = score >= Math.ceil(totalQuestions / 2); // Need more than half correct to pass
    setProgress(prev => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lessonId]: {
          ...prev.completedLessons[lessonId],
          quizScore: score,
          quizPassed: passed,
        },
      },
      totalScore: prev.totalScore + score,
      quizzesTaken: prev.quizzesTaken + 1,
    }));
    return passed;
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
  }, []);

  const getLessonProgress = useCallback((lessonId: string): LessonProgress => {
    return progress.completedLessons[lessonId] || {
      completed: false,
      quizScore: null,
      quizPassed: false,
    };
  }, [progress]);

  const getCompletedCount = useCallback(() => {
    return Object.values(progress.completedLessons).filter(l => l.completed).length;
  }, [progress]);

  const getQuizzesPassedCount = useCallback(() => {
    return Object.values(progress.completedLessons).filter(l => l.quizPassed).length;
  }, [progress]);

  const getOverallProgress = useCallback((totalModules: number) => {
    const completed = Object.values(progress.completedLessons).filter(l => l.completed).length;
    return Math.round((completed / totalModules) * 100);
  }, [progress]);

  const isLessonUnlocked = useCallback((lessonId: string, lessonIds: string[]): boolean => {
    const index = lessonIds.indexOf(lessonId);
    if (index === 0) return true; // First lesson always unlocked

    const previousLessonId = lessonIds[index - 1];
    const previousProgress = progress.completedLessons[previousLessonId];

    return previousProgress?.completed && previousProgress?.quizPassed;
  }, [progress]);

  return {
    progress,
    markLessonComplete,
    saveQuizScore,
    resetProgress,
    getLessonProgress,
    getCompletedCount,
    getQuizzesPassedCount,
    getOverallProgress,
    isLessonUnlocked,
  };
}

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;

    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue];
}
