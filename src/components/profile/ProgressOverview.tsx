import { motion } from 'framer-motion';
import { CheckCircle, Clock, Circle } from 'lucide-react';
import type { ModuleProgress } from '../../data/profileData';

interface ProgressOverviewProps {
  modules: ModuleProgress[];
}

export default function ProgressOverview({ modules }: ProgressOverviewProps) {
  const getStatusIcon = (status: ModuleProgress['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-cyber-green" size={12} />;
      case 'in-progress':
        return <Clock className="text-yellow-400" size={12} />;
      default:
        return <Circle className="text-white/30" size={12} />;
    }
  };

  const getStatusColor = (status: ModuleProgress['status']) => {
    switch (status) {
      case 'completed':
        return 'from-cyber-green to-cyber-green';
      case 'in-progress':
        return 'from-cyber-blue to-cyber-cyan';
      default:
        return 'from-white/20 to-white/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6"
    >
      <h2 className="text-white text-sm sm:text-base md:text-lg font-medium mb-3 sm:mb-4 md:mb-6 flex items-center gap-1.5 sm:gap-2">
        <CheckCircle className="text-cyber-green" size={14} />
        Learning Progress
      </h2>
      <div className="space-y-2 sm:space-y-3 md:space-y-4">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 + index * 0.03 }}
            className="group"
          >
            <div className="flex items-center justify-between mb-1 sm:mb-1.5 md:mb-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {getStatusIcon(module.status)}
                <span className="text-white text-[10px] sm:text-xs md:text-sm font-light group-hover:text-cyber-cyan transition-colors">
                  {module.title}
                </span>
              </div>
              <span className="text-white/60 text-[10px] sm:text-xs">{module.progress}%</span>
            </div>
            <div className="h-1 sm:h-1.5 md:h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${module.progress}%` }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.05 }}
                className={`h-full bg-gradient-to-r ${getStatusColor(module.status)} rounded-full`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
