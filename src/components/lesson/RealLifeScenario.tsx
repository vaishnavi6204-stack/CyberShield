import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, AlertTriangle, CheckCircle, ChevronRight } from 'lucide-react';

interface RealLifeScenarioProps {
  scenario: string;
  question: string;
  warningSigns: string[];
  correctActions: string[];
}

export default function RealLifeScenario({
  scenario,
  question,
  warningSigns,
  correctActions,
}: RealLifeScenarioProps) {
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 border-l-4 border-yellow-400"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-yellow-400/20 flex items-center justify-center">
          <Eye className="text-yellow-400" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Real-Life Scenario</h2>
      </div>

      {/* Scenario */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10">
        <p className="text-white/90 text-xs sm:text-sm md:text-base font-light leading-relaxed whitespace-pre-line">
          {scenario}
        </p>
      </div>

      {/* Question */}
      <div className="mb-4 sm:mb-6">
        <p className="text-cyber-cyan text-sm sm:text-base font-medium">{question}</p>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setShowAnswers(!showAnswers)}
        className="flex items-center gap-2 text-yellow-400 text-xs sm:text-sm hover:text-yellow-300 transition-colors"
      >
        <ChevronRight
          size={14}
          className={`transition-transform ${showAnswers ? 'rotate-90' : ''}`}
        />
        {showAnswers ? 'Hide Analysis' : 'Show Analysis'}
      </button>

      {/* Answers */}
      <AnimatePresence>
        {showAnswers && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 space-y-4"
          >
            {/* Warning Signs */}
            <div>
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <AlertTriangle className="text-red-400" size={14} />
                <span className="text-red-400 text-xs sm:text-sm font-medium">Warning Signs</span>
              </div>
              <div className="space-y-2">
                {warningSigns.map((sign, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-2 p-2.5 sm:p-3 rounded-lg bg-red-400/10 border border-red-400/20"
                  >
                    <span className="text-red-400 text-xs">•</span>
                    <span className="text-white/80 text-[10px] sm:text-xs font-light">{sign}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Correct Actions */}
            <div>
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <CheckCircle className="text-cyber-green" size={14} />
                <span className="text-cyber-green text-xs sm:text-sm font-medium">What You Should Do</span>
              </div>
              <div className="space-y-2">
                {correctActions.map((action, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="flex items-start gap-2 p-2.5 sm:p-3 rounded-lg bg-cyber-green/10 border border-cyber-green/20"
                  >
                    <CheckCircle className="text-cyber-green flex-shrink-0" size={12} />
                    <span className="text-white/80 text-[10px] sm:text-xs font-light">{action}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
