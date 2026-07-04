import { motion } from 'framer-motion';
import { XCircle, AlertTriangle } from 'lucide-react';

interface CommonMistakesProps {
  mistakes: {
    mistake: string;
    why: string;
    consequence: string;
  }[];
}

export default function CommonMistakes({ mistakes }: CommonMistakesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 border-l-4 border-red-400"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-red-400/20 flex items-center justify-center">
          <XCircle className="text-red-400" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Common Mistakes</h2>
        <span className="text-white/40 text-[10px] sm:text-xs">Avoid These</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {mistakes.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.05 }}
            className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-red-400/5 border border-red-400/20 hover:border-red-400/30 transition-all"
          >
            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-400/20 flex items-center justify-center flex-shrink-0">
                <XCircle className="text-red-400" size={12} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">{item.mistake}</h3>
                <p className="text-white/60 text-[10px] sm:text-xs font-light mb-1.5 sm:mb-2">{item.why}</p>
                <div className="flex items-start gap-1.5 text-red-400/80 text-[9px] sm:text-[10px]">
                  <AlertTriangle size={10} className="flex-shrink-0 mt-0.5" />
                  <span className="font-light">{item.consequence}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
