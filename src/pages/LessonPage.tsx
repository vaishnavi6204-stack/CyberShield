import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react';
import { getLessonById, getNextLesson, modules } from '../data/moduleData';
import { getFullLessonContent } from '../data/fullLessonContent';
import { useSupabaseProgress } from '../hooks/useSupabaseProgress';
import { useAuth } from '../contexts/AuthContext';
import { useProfile } from '../contexts/ProfileContext';

// Lesson Section Components
import LessonHeader from '../components/lesson/LessonHeader';
import LessonOverview from '../components/lesson/LessonOverview';
import WhyItMatters from '../components/lesson/WhyItMatters';
import CoreConceptGrid from '../components/lesson/CoreConceptGrid';
import InteractiveDiagram from '../components/lesson/InteractiveDiagram';
import RealLifeScenario from '../components/lesson/RealLifeScenario';
import CommonMistakes from '../components/lesson/CommonMistakes';
import BestPractices from '../components/lesson/BestPractices';
import MythFactCards from '../components/lesson/MythFactCards';
import KnowledgeCheck from '../components/lesson/KnowledgeCheck';
import KeyTakeaways from '../components/lesson/KeyTakeaways';
import ResourceSection from '../components/lesson/ResourceSection';
import LessonCompletion from '../components/lesson/LessonCompletion';

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    modules: dbModules,
    lessonProgress,
    loading: progressLoading,
    error: progressError,
    getLessonProgress,
    saveLessonProgress,
    saveQuizAttempt,
    refreshData,
  } = useSupabaseProgress();
  const { savedLessons, addSavedLesson, removeSavedLesson, isLessonSaved } = useProfile();

  // Local state for completion handling
  const [isMarkingComplete, setIsMarkingComplete] = useState(false);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [isLocallyCompleted, setIsLocallyCompleted] = useState(false);

  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const fullContent = lessonId ? getFullLessonContent(lessonId) : undefined;
  const nextLesson = lessonId ? getNextLesson(lessonId) : null;
  const currentLessonProgress = lessonId ? getLessonProgress(lessonId) : null;

  // Check if lesson is unlocked (sequential learning)
  const allLessonIds = dbModules.length > 0
    ? dbModules.map(m => m.lesson_id)
    : modules.map(m => m.lessonId);

  const isLessonUnlocked = (id: string, allIds: string[]): boolean => {
    const lessonIndex = allIds.indexOf(id);
    if (lessonIndex === 0) return true;
    if (lessonIndex === -1) return true; // Allow if not in sequence

    const prevLessonId = allIds[lessonIndex - 1];
    const prevProgress = getLessonProgress(prevLessonId);
    return prevProgress?.quiz_passed ?? false;
  };

  const isUnlocked = lessonId ? isLessonUnlocked(lessonId, allLessonIds) : false;
  const saved = lessonId ? isLessonSaved(lessonId) : false;

  // Check if completed (either from DB or locally)
  const isCompleted = currentLessonProgress?.completed || isLocallyCompleted;

  const handleToggleSave = () => {
    if (!lessonId || !lesson) return;
    if (saved) {
      removeSavedLesson(lessonId);
    } else {
      const module = modules.find(m => m.lessonId === lessonId);
      addSavedLesson({
        id: lessonId,
        title: lesson.title,
        module: module?.title || 'Unknown Module',
        savedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        progress: currentLessonProgress?.quiz_passed ? 100 : currentLessonProgress?.quiz_score ? 50 : 0,
      });
    }
  };

  const handleMarkComplete = async () => {
    if (!lessonId || !user) {
      setCompletionError('You must be logged in to mark lessons as complete');
      return;
    }

    setIsMarkingComplete(true);
    setCompletionError(null);

    try {
      const success = await saveLessonProgress(lessonId, true, undefined, undefined);

      if (success) {
        setIsLocallyCompleted(true);
        await refreshData();
      } else {
        setCompletionError('Failed to save progress. Please try again.');
      }
    } catch (err) {
      console.error('Error marking lesson complete:', err);
      setCompletionError('An unexpected error occurred. Please try again.');
    } finally {
      setIsMarkingComplete(false);
    }
  };

  const handleQuizComplete = async (score: number, total: number) => {
    if (!lessonId) return;
    await saveQuizAttempt(lessonId, score, total, []);
  };

  const handleRetake = () => {
    setIsLocallyCompleted(false);
    setCompletionError(null);
  };

  // Loading state
  if (progressLoading) {
    return (
      <div className="min-h-screen bg-cyber-dark flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-cyber-cyan mx-auto mb-4" size={32} />
          <p className="text-white/50 text-sm">Loading lesson...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (progressError) {
    return (
      <div className="min-h-screen bg-cyber-dark flex items-center justify-center p-4">
        <div className="glass-card rounded-2xl p-8 text-center max-w-md">
          <AlertTriangle className="text-red-400 mx-auto mb-4" size={32} />
          <h1 className="text-white text-xl mb-2">Error Loading Lesson</h1>
          <p className="text-white/50 text-sm mb-4">{progressError}</p>
          <button
            onClick={() => navigate('/learn')}
            className="text-cyber-blue hover:text-cyber-cyan transition-colors"
          >
            Return to Learning Modules
          </button>
        </div>
      </div>
    );
  }

  // Lesson not found
  if (!lesson || !fullContent) {
    return (
      <div className="min-h-screen bg-cyber-dark flex items-center justify-center p-4">
        <div className="glass-card rounded-2xl p-8 text-center max-w-md">
          <h1 className="text-white text-xl sm:text-2xl font-display mb-4">Lesson Not Found</h1>
          <p className="text-white/50 text-sm mb-4">The lesson you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/learn')}
            className="text-cyber-blue hover:text-cyber-cyan transition-colors"
          >
            Return to Learning Modules
          </button>
        </div>
      </div>
    );
  }

  const progress = isCompleted ? 100 : currentLessonProgress?.quiz_score !== undefined ? 50 : 0;

  return (
    <div className="min-h-screen bg-cyber-dark pt-14 sm:pt-16 md:pt-20">
      {/* Header */}
      <div className="bg-cyber-darker border-b border-white/10 sticky top-14 sm:top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-4">
          <Link
            to="/learn"
            className="inline-flex items-center text-white/70 hover:text-white text-[10px] sm:text-xs md:text-sm transition-colors"
          >
            <ArrowLeft size={12} className="mr-1.5 sm:mr-2" />
            Back to Modules
          </Link>
        </div>
      </div>

      {!isUnlocked && !isCompleted ? (
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 md:py-20 text-center">
          <div className="glass-card rounded-xl sm:rounded-2xl p-6 sm:p-8 max-w-md mx-auto">
            <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 rounded-full bg-cyber-blue/20 flex items-center justify-center">
              <span className="text-2xl">🔒</span>
            </div>
            <h2 className="text-white text-lg sm:text-xl font-display mb-3 sm:mb-4">Lesson Locked</h2>
            <p className="text-white/60 text-xs sm:text-sm mb-6">
              Complete the previous lesson and pass its quiz to unlock this module.
            </p>
            <Link
              to="/learn"
              className="liquid-glass rounded-full px-6 py-2.5 sm:py-3 text-white/90 text-xs sm:text-sm inline-block"
            >
              View Learning Path
            </Link>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-12">
          {/* Lesson Header */}
          <LessonHeader
            title={fullContent.title}
            description={fullContent.description}
            readingTime={fullContent.readingTime}
            difficulty={fullContent.difficulty}
            progress={progress}
            isCompleted={isCompleted && (currentLessonProgress?.quiz_passed ?? false)}
            isSaved={saved}
            onToggleSave={handleToggleSave}
          />

          <div className="space-y-4 sm:space-y-6 md:space-y-8 mt-4 sm:mt-6 md:mt-8">
            {/* Overview */}
            <LessonOverview content={fullContent.overview} />

            {/* Why It Matters */}
            <WhyItMatters reasons={fullContent.whyItMatters} />

            {/* Core Concepts */}
            <CoreConceptGrid concepts={fullContent.coreConcepts} />

            {/* Interactive Diagram */}
            <InteractiveDiagram
              title="Visual Overview"
              description="Understanding the key components"
              diagramType={fullContent.diagramType}
              elements={fullContent.diagramElements}
            />

            {/* Real-Life Scenario */}
            <RealLifeScenario
              scenario={fullContent.scenario}
              question={fullContent.scenarioQuestion}
              warningSigns={fullContent.warningSigns}
              correctActions={fullContent.correctActions}
            />

            {/* Common Mistakes */}
            <CommonMistakes mistakes={fullContent.mistakes} />

            {/* Best Practices */}
            <BestPractices practices={fullContent.practices} />

            {/* Myth vs Fact */}
            <MythFactCards cards={fullContent.mythFactCards} />

            {/* Knowledge Check */}
            <div className="space-y-4 sm:space-y-6">
              <KnowledgeCheck
                questions={fullContent.quizQuestions}
              />
            </div>

            {/* Key Takeaways */}
            <KeyTakeaways takeaways={fullContent.keyTakeaways} />

            {/* Additional Resources */}
            <ResourceSection resources={fullContent.resources} />

            {/* Lesson Completion */}
            <LessonCompletion
              isCompleted={isCompleted}
              lessonTitle={lesson.title}
              nextLessonId={nextLesson?.id}
              nextLessonTitle={nextLesson?.title}
              onMarkComplete={handleMarkComplete}
              onRetake={handleRetake}
              isLoading={isMarkingComplete}
              error={completionError}
            />
          </div>
        </div>
      )}
    </div>
  );
}
