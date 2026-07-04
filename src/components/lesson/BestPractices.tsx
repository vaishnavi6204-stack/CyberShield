import { motion } from 'framer-motion';
import { CheckCircle, Shield } from 'lucide-react';

interface BestPracticesProps {
  practices: {
    title: string;
    description: string;
    tip?: string;
  }[];
}

export default function BestPractices({ practices }: BestPracticesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 border-l-4 border-cyber-green"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-cyber-green/20 flex items-center justify-center">
          <Shield className="text-cyber-green" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Best Practices</h2>
        <span className="text-white/40 text-[10px] sm:text-xs">Do This</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {practices.map((practice, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.05 }}
            className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-cyber-green/5 border border-cyber-green/20 hover:border-cyber-green/30 transition-all"
          >
            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyber-green/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="text-cyber-green" size={12} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-xs sm:text-sm font-medium mb-1">{practice.title}</h3>
                <p className="text-white/60 text-[10px] sm:text-xs font-light mb-2">{practice.description}</p>
                {practice.tip && (
                  <div className="p-2 rounded bg-white/5 border border-white/10">
                    <span className="text-cyber-cyan text-[9px] sm:text-[10px]">💡 {practice.tip}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
