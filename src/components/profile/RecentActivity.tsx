import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import type { ActivityItem } from '../../data/profileData';

interface RecentActivityProps {
  activities: ActivityItem[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityColor = (type: ActivityItem['type']) => {
    const colors = {
      completed: 'cyber-green',
      saved: 'cyber-cyan',
      started: 'cyber-blue',
      earned: 'yellow-400',
      quiz: 'purple-400',
    };
    return colors[type];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6"
    >
      <h2 className="text-white text-sm sm:text-base md:text-lg font-medium mb-3 sm:mb-4 md:mb-6 flex items-center gap-1.5 sm:gap-2">
        <Clock className="text-cyber-cyan" size={14} />
        Recent Activity
      </h2>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-3 sm:left-4 md:left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-blue via-cyber-cyan to-transparent" />

        {/* Activities */}
        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {activities.map((activity, index) => {
            const color = getActivityColor(activity.type);
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.03 }}
                className="relative pl-8 sm:pl-9 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className={`absolute left-1.5 sm:left-2 md:left-3 top-1 w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 rounded-full border-2 ${
                  color === 'cyber-green' ? 'bg-cyber-green/20 border-cyber-green' :
                  color === 'cyber-cyan' ? 'bg-cyber-cyan/20 border-cyber-cyan' :
                  color === 'cyber-blue' ? 'bg-cyber-blue/20 border-cyber-blue' :
                  color === 'yellow-400' ? 'bg-yellow-400/20 border-yellow-400' :
                  'bg-purple-400/20 border-purple-400'
                } flex items-center justify-center`}>
                  <div className={`w-1 sm:w-1.5 md:w-2 h-1 sm:h-1.5 md:h-2 rounded-full ${
                    color === 'cyber-green' ? 'bg-cyber-green' :
                    color === 'cyber-cyan' ? 'bg-cyber-cyan' :
                    color === 'cyber-blue' ? 'bg-cyber-blue' :
                    color === 'yellow-400' ? 'bg-yellow-400' :
                    'bg-purple-400'
                  }`} />
                </div>

                {/* Content */}
                <div className="p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                  <div className="flex items-start gap-2 sm:gap-2.5 md:gap-3">
                    <div className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${
                      color === 'cyber-green' ? 'bg-cyber-green/20 text-cyber-green' :
                      color === 'cyber-cyan' ? 'bg-cyber-cyan/20 text-cyber-cyan' :
                      color === 'cyber-blue' ? 'bg-cyber-blue/20 text-cyber-blue' :
                      color === 'yellow-400' ? 'bg-yellow-400/20 text-yellow-400' :
                      'bg-purple-400/20 text-purple-400'
                    }`}>
                      <activity.icon size={12} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white text-[11px] sm:text-xs md:text-sm font-medium mb-0.5 sm:mb-1">
                        {activity.title}
                      </h4>
                      <p className="text-white/60 text-[9px] sm:text-[10px] md:text-xs font-light">
                        {activity.description}
                      </p>
                      <span className="text-white/40 text-[8px] sm:text-[9px] md:text-[10px] mt-0.5 sm:mt-1 inline-block">
                        {activity.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
