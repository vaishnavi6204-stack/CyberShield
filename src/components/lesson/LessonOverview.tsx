import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

interface LessonOverviewProps {
  content: string;
}

export default function LessonOverview({ content }: LessonOverviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-cyber-blue/20 flex items-center justify-center">
          <BookOpen className="text-cyber-blue" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Overview</h2>
      </div>
      <div className="text-white/80 font-light text-xs sm:text-sm md:text-base leading-relaxed whitespace-pre-line">
        {content}
      </div>
    </motion.div>
  );
}
