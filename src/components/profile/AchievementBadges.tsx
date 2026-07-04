import { motion } from 'framer-motion';
import { Award, Lock } from 'lucide-react';
import type { Achievement } from '../../data/profileData';

interface AchievementBadgesProps {
  achievements: Achievement[];
}

export default function AchievementBadges({ achievements }: AchievementBadgesProps) {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      'cyber-blue': { bg: 'bg-cyber-blue/20', text: 'text-cyber-blue', border: 'border-cyber-blue/30' },
      'cyber-green': { bg: 'bg-cyber-green/20', text: 'text-cyber-green', border: 'border-cyber-green/30' },
      'red-400': { bg: 'bg-red-400/20', text: 'text-red-400', border: 'border-red-400/30' },
      'yellow-400': { bg: 'bg-yellow-400/20', text: 'text-yellow-400', border: 'border-yellow-400/30' },
      'purple-400': { bg: 'bg-purple-400/20', text: 'text-purple-400', border: 'border-purple-400/30' },
      'cyber-cyan': { bg: 'bg-cyber-cyan/20', text: 'text-cyber-cyan', border: 'border-cyber-cyan/30' },
    };
    return colors[color] || colors['cyber-blue'];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6"
    >
      <h2 className="text-white text-sm sm:text-base md:text-lg font-medium mb-3 sm:mb-4 md:mb-6 flex items-center gap-1.5 sm:gap-2">
        <Award className="text-yellow-400" size={14} />
        Achievements
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
        {achievements.map((achievement, index) => {
          const colors = getColorClasses(achievement.color);
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.03 }}
              className={`p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl border transition-all ${
                achievement.earned
                  ? `${colors.bg} ${colors.border}`
                  : 'bg-white/5 border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-start gap-2 sm:gap-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  achievement.earned ? colors.bg : 'bg-white/10'
                }`}>
                  {achievement.earned ? (
                    <achievement.icon className={colors.text} size={16} />
                  ) : (
                    <Lock className="text-white/40" size={14} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-[11px] sm:text-xs md:text-sm font-medium mb-0.5 sm:mb-1 ${
                    achievement.earned ? 'text-white' : 'text-white/50'
                  }`}>
                    {achievement.title}
                  </h3>
                  <p className="text-white/60 text-[9px] sm:text-[10px] md:text-xs font-light line-clamp-2">
                    {achievement.description}
                  </p>
                  {achievement.earned && achievement.earnedDate && (
                    <p className="text-white/40 text-[8px] sm:text-[10px] mt-1 sm:mt-1.5">
                      Earned {achievement.earnedDate}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
