import { motion } from 'framer-motion';
import { Target, Shield, AlertTriangle, Users } from 'lucide-react';

interface WhyItMattersProps {
  reasons: {
    icon: 'shield' | 'alert' | 'users' | 'target';
    title: string;
    description: string;
  }[];
}

export default function WhyItMatters({ reasons }: WhyItMattersProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'shield': return Shield;
      case 'alert': return AlertTriangle;
      case 'users': return Users;
      default: return Target;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'shield': return 'text-cyber-blue bg-cyber-blue/20';
      case 'alert': return 'text-yellow-400 bg-yellow-400/20';
      case 'users': return 'text-cyber-cyan bg-cyber-cyan/20';
      default: return 'text-cyber-green bg-cyber-green/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-cyber-green/20 flex items-center justify-center">
          <Target className="text-cyber-green" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Why It Matters</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {reasons.map((reason, index) => {
          const Icon = getIcon(reason.icon);
          const colors = getIconColor(reason.icon);
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
              className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colors}`}>
                  <Icon size={16} />
                </div>
                <div>
                  <h3 className="text-white text-xs sm:text-sm font-medium mb-1">{reason.title}</h3>
                  <p className="text-white/60 text-[10px] sm:text-xs font-light">{reason.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
