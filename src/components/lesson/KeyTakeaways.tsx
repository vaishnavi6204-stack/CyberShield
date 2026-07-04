import { motion } from 'framer-motion';
import { CheckCircle, Star } from 'lucide-react';

interface KeyTakeawaysProps {
  takeaways: string[];
}

export default function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 bg-gradient-to-br from-cyber-blue/10 to-cyber-green/5"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-yellow-400/20 flex items-center justify-center">
          <Star className="text-yellow-400" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Key Takeaways</h2>
      </div>

      <div className="space-y-2.5 sm:space-y-3">
        {takeaways.map((takeaway, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + index * 0.05 }}
            className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyber-green/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="text-cyber-green" size={12} />
            </div>
            <p className="text-white/80 text-xs sm:text-sm font-light leading-relaxed">{takeaway}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
