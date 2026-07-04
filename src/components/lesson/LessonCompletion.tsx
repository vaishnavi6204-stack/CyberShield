import { motion } from 'framer-motion';
import { CheckCircle, Award, ArrowRight, RotateCcw, Loader2, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LessonCompletionProps {
  isCompleted: boolean;
  lessonTitle: string;
  nextLessonId?: string;
  nextLessonTitle?: string;
  onMarkComplete: () => Promise<void>;
  onRetake: () => void;
  isLoading?: boolean;
  error?: string | null;
}

export default function LessonCompletion({
  isCompleted,
  lessonTitle,
  nextLessonId,
  nextLessonTitle,
  onMarkComplete,
  onRetake,
  isLoading = false,
  error = null,
}: LessonCompletionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1.1 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-center"
    >
      {isCompleted ? (
        <>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: 'spring' }}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cyber-green/20 flex items-center justify-center mx-auto mb-4 sm:mb-6"
          >
            <Award className="text-cyber-green" size={32} />
          </motion.div>

          <h2 className="text-white text-lg sm:text-xl md:text-2xl font-medium mb-2 sm:mb-3">
            Lesson Completed!
          </h2>

          <p className="text-white/60 text-xs sm:text-sm mb-4 sm:mb-6">
            Great job! You have successfully completed "{lessonTitle}".
          </p>

          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-cyber-green/10 border border-cyber-green/20 max-w-xs mx-auto">
            <CheckCircle className="text-cyber-green" size={16} />
            <span className="text-cyber-green text-xs sm:text-sm">Progress updated</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onRetake}
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white/10 text-white text-xs sm:text-sm hover:bg-white/20 transition-all"
            >
              <RotateCcw size={14} />
              Retake Lesson
            </button>

            {nextLessonId && nextLessonTitle && (
              <Link
                to={`/lesson/${nextLessonId}`}
                className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-cyber-blue text-white text-xs sm:text-sm hover:bg-cyber-blue/80 transition-all"
              >
                Next: {nextLessonTitle}
                <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cyber-blue/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-cyber-blue" size={28} />
          </div>

          <h2 className="text-white text-base sm:text-lg font-medium mb-2">
            Ready to Complete?
          </h2>

          <p className="text-white/60 text-xs sm:text-sm mb-4 sm:mb-6">
            Mark this lesson as complete to track your progress.
          </p>

          {/* Error State */}
          {error && (
            <div className="flex items-center justify-center gap-2 mb-4 p-3 rounded-lg bg-red-400/10 border border-red-400/20 max-w-xs mx-auto">
              <AlertTriangle className="text-red-400" size={14} />
              <span className="text-red-400 text-xs">{error}</span>
            </div>
          )}

          <button
            onClick={onMarkComplete}
            disabled={isLoading}
            className="flex items-center gap-2 mx-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-cyber-green text-white text-xs sm:text-sm font-medium hover:bg-cyber-green/80 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle size={14} />
                Mark as Completed
              </>
            )}
          </button>
        </>
      )}
    </motion.div>
  );
}
