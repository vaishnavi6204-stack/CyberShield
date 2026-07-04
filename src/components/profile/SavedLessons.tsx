import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, Trash2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SavedLesson } from '../../contexts/ProfileContext';

interface SavedLessonsProps {
  lessons: SavedLesson[];
  onRemove: (lessonId: string) => void;
}

export default function SavedLessons({ lessons, onRemove }: SavedLessonsProps) {
  if (lessons.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
      >
        <h2 className="text-white text-base sm:text-lg font-medium mb-4 sm:mb-6 flex items-center gap-2">
          <Bookmark className="text-cyber-cyan" size={18} />
          Saved Lessons
        </h2>
        <div className="text-center py-8 sm:py-12">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
            <Bookmark className="text-white/30" size={24} />
          </div>
          <p className="text-white/50 text-sm sm:text-base">
            No saved lessons yet.
          </p>
          <p className="text-white/30 text-xs sm:text-sm mt-2">
            Bookmark lessons from the learning modules to see them here.
          </p>
          <Link
            to="/learn"
            className="mt-4 sm:mt-6 inline-block px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-cyber-blue/20 text-cyber-blue text-xs sm:text-sm hover:bg-cyber-blue/30 transition-colors"
          >
            Browse Lessons
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-white text-base sm:text-lg font-medium flex items-center gap-2">
          <Bookmark className="text-cyber-cyan" size={18} />
          Saved Lessons
          <span className="text-white/50 text-xs sm:text-sm font-light">({lessons.length})</span>
        </h2>
      </div>
      <div className="space-y-2 sm:space-y-3">
        <AnimatePresence>
          {lessons.map((lesson, index) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="flex items-center justify-between p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
            >
              <Link
                to={`/lesson/${lesson.id}`}
                className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-cyber-blue/20 flex items-center justify-center flex-shrink-0">
                  <Bookmark className="text-cyber-blue" size={14} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-white text-xs sm:text-sm font-medium truncate group-hover:text-cyber-cyan transition-colors">
                    {lesson.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] md:text-xs text-white/50">
                    <span>{lesson.module}</span>
                    <span className="hidden sm:inline">-</span>
                    <span>Saved {lesson.savedDate}</span>
                  </div>
                </div>
              </Link>
              <div className="flex items-center gap-2 sm:gap-3 ml-2 flex-shrink-0">
                <div className="text-right hidden xs:block">
                  <div className="text-white/80 text-[10px] sm:text-xs">{lesson.progress}%</div>
                  <div className="w-12 sm:w-14 md:w-20 h-1 sm:h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${lesson.progress === 100 ? 'bg-cyber-green' : 'bg-cyber-blue'}`}
                      style={{ width: `${lesson.progress}%` }}
                    />
                  </div>
                </div>
                <Link
                  to={`/lesson/${lesson.id}`}
                  className="hidden sm:flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 text-white/40 group-hover:text-cyber-blue group-hover:bg-cyber-blue/10 transition-all"
                >
                  <ChevronRight size={14} />
                </Link>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onRemove(lesson.id);
                  }}
                  className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all"
                  title="Remove from saved"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
