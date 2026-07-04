import { motion } from 'framer-motion';
import {
  BookOpen,
  Target,
  Flame,
  Award,
  FileCheck,
  Shield,
} from 'lucide-react';
import type { ProfileStats } from '../../data/profileData';

interface ProfileStatsProps {
  stats: ProfileStats;
}

export default function ProfileStats({ stats }: ProfileStatsProps) {
  const statsItems = [
    {
      icon: BookOpen,
      label: 'Modules',
      value: `${stats.modulesCompleted}/${stats.totalModules}`,
      color: 'cyber-blue',
    },
    {
      icon: Target,
      label: 'Quiz Avg',
      value: `${stats.quizAverageScore}%`,
      color: 'cyber-green',
    },
    {
      icon: Flame,
      label: 'Streak',
      value: stats.learningStreak,
      color: 'orange-400',
    },
    {
      icon: Award,
      label: 'Certs',
      value: stats.certificatesEarned,
      color: 'yellow-400',
    },
    {
      icon: FileCheck,
      label: 'Saved',
      value: stats.savedResources,
      color: 'purple-400',
    },
    {
      icon: Shield,
      label: 'Labs',
      value: stats.practiceLabsCompleted,
      color: 'cyber-cyan',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6"
    >
      <h2 className="text-white text-sm sm:text-base md:text-lg font-medium mb-3 sm:mb-4 md:mb-6 flex items-center gap-1.5 sm:gap-2">
        <Target className="text-cyber-blue" size={14} />
        Profile Stats
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
        {statsItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 + index * 0.03 }}
            className="text-center p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
          >
            <div className={`inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full mb-1.5 sm:mb-2 md:mb-3 ${
              item.color === 'cyber-blue' ? 'bg-cyber-blue/20 text-cyber-blue' :
              item.color === 'cyber-green' ? 'bg-cyber-green/20 text-cyber-green' :
              item.color === 'orange-400' ? 'bg-orange-400/20 text-orange-400' :
              item.color === 'yellow-400' ? 'bg-yellow-400/20 text-yellow-400' :
              item.color === 'purple-400' ? 'bg-purple-400/20 text-purple-400' :
              'bg-cyber-cyan/20 text-cyber-cyan'
            }`}>
              <item.icon size={12} className="sm:w-3.5 sm:h-3.5 md:w-5 md:h-5" />
            </div>
            <div className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-medium mb-0.5 sm:mb-1">
              {item.value}
            </div>
            <div className="text-white/50 text-[9px] sm:text-[10px] md:text-xs">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
