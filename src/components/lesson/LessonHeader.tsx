import { motion } from 'framer-motion';
import { Clock, BarChart3, BookOpen, Award, Bookmark, Shield } from 'lucide-react';

interface LessonHeaderProps {
  title: string;
  description: string;
  readingTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  isCompleted: boolean;
  isSaved: boolean;
  onToggleSave: () => void;
}

export default function LessonHeader({
  title,
  description,
  readingTime,
  difficulty,
  progress,
  isCompleted,
  isSaved,
  onToggleSave,
}: LessonHeaderProps) {
  const difficultyConfig = {
    Beginner: { bg: 'bg-cyber-green/10', text: 'text-cyber-green', border: 'border-cyber-green/20', label: 'Beginner' },
    Intermediate: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', label: 'Intermediate' },
    Advanced: { bg: 'bg-red-400/10', text: 'text-red-400', border: 'border-red-400/20', label: 'Advanced' },
  };

  const config = difficultyConfig[difficulty];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8"
    >
      <div className="flex flex-col gap-5 sm:gap-6">
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {/* Module Label */}
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-cyber-blue/10 flex items-center justify-center">
                <Shield className="text-cyber-cyan" size={14} />
              </div>
              <span className="text-cyber-cyan/70 text-[10px] sm:text-xs uppercase tracking-[0.15em] font-light">
                Learning Module
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-white mb-2 sm:mb-3 tracking-tight">
              {title}
            </h1>

            {/* Description */}
            <p className="text-white/50 font-light text-xs sm:text-sm md:text-base leading-relaxed">
              {description}
            </p>
          </div>

          {/* Save Button */}
          <button
            onClick={onToggleSave}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[10px] sm:text-xs transition-all flex-shrink-0 ${
              isSaved
                ? 'bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20'
                : 'bg-white/[0.03] text-white/50 border border-white/[0.06] hover:bg-white/[0.06] hover:text-white/70'
            }`}
          >
            <Bookmark size={12} className={`sm:w-3.5 sm:h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Meta Row */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* Reading Time */}
          <div className="flex items-center gap-1.5 text-white/40 text-[10px] sm:text-xs">
            <Clock size={12} />
            {readingTime}
          </div>

          {/* Difficulty Badge */}
          <div className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full ${config.bg} ${config.text} ${config.border} border text-[10px] sm:text-xs`}>
            {config.label}
          </div>

          {/* Completed Badge */}
          {isCompleted && (
            <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-cyber-green/10 text-cyber-green border border-cyber-green/20 text-[10px] sm:text-xs">
              <Award size={12} />
              Completed
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 sm:space-y-2.5">
          <div className="flex items-center justify-between text-[10px] sm:text-xs">
            <span className="text-white/40 flex items-center gap-1.5">
              <BarChart3 size={12} />
              <span className="uppercase tracking-wider">Progress</span>
            </span>
            <span className={`font-medium ${progress === 100 ? 'text-cyber-green' : 'text-cyber-cyan'}`}>
              {progress}%
            </span>
          </div>

          <div className="h-1.5 sm:h-2 bg-white/[0.04] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className={`h-full rounded-full ${
                progress === 100
                  ? 'bg-gradient-to-r from-cyber-green to-cyber-cyan'
                  : 'bg-gradient-to-r from-cyber-blue to-cyber-cyan'
              }`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
