import { motion } from 'framer-motion';
import { Network } from 'lucide-react';

interface InteractiveDiagramProps {
  title: string;
  description: string;
  diagramType: 'flow' | 'shield' | 'network' | 'attack' | 'layers';
  elements: {
    label: string;
    description?: string;
    color?: string;
  }[];
}

export default function InteractiveDiagram({ title, description, diagramType, elements }: InteractiveDiagramProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-purple-400/20 flex items-center justify-center">
          <Network className="text-purple-400" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">{title}</h2>
      </div>

      <p className="text-white/60 text-xs sm:text-sm font-light mb-4 sm:mb-6">{description}</p>

      {/* Visual Diagram */}
      <div className="relative bg-white/5 rounded-lg sm:rounded-xl p-4 sm:p-6 overflow-hidden">
        {diagramType === 'flow' && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {elements.map((el, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-4">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-cyber-blue/20 border border-cyber-blue/30 text-cyber-blue text-[10px] sm:text-xs font-medium text-center"
                >
                  {el.label}
                </motion.div>
                {index < elements.length - 1 && (
                  <div className="text-white/30">→</div>
                )}
              </div>
            ))}
          </div>
        )}

        {diagramType === 'shield' && (
          <div className="flex flex-col items-center justify-center">
            <div className="relative">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-cyber-green/20 to-cyber-blue/20 border-2 border-cyber-green/30 flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cyber-dark border border-white/10 flex items-center justify-center text-2xl sm:text-3xl">
                  🛡️
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyber-green flex items-center justify-center text-white text-[10px] sm:text-xs">
                ✓
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
              {elements.map((el, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/10 text-white/80 text-[10px] sm:text-xs"
                >
                  {el.label}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {diagramType === 'layers' && (
          <div className="space-y-2 sm:space-y-3 max-w-md mx-auto">
            {elements.map((el, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border transition-all ${
                  el.color === 'red'
                    ? 'bg-red-400/10 border-red-400/30 text-red-400'
                    : el.color === 'yellow'
                    ? 'bg-yellow-400/10 border-yellow-400/30 text-yellow-400'
                    : el.color === 'green'
                    ? 'bg-cyber-green/10 border-cyber-green/30 text-cyber-green'
                    : 'bg-cyber-blue/10 border-cyber-blue/30 text-cyber-blue'
                }`}
              >
                <div className="text-[10px] sm:text-xs font-medium">{el.label}</div>
                {el.description && (
                  <div className="text-white/50 text-[9px] sm:text-[10px] mt-1">{el.description}</div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {(diagramType === 'network' || diagramType === 'attack') && (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {elements.map((el, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.08 }}
                className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border text-center min-w-[80px] sm:min-w-[100px] ${
                  el.color === 'red'
                    ? 'bg-red-400/10 border-red-400/30'
                    : el.color === 'green'
                    ? 'bg-cyber-green/10 border-cyber-green/30'
                    : 'bg-cyber-blue/10 border-cyber-blue/30'
                }`}
              >
                <div className={`text-[10px] sm:text-xs font-medium ${
                  el.color === 'red' ? 'text-red-400' : el.color === 'green' ? 'text-cyber-green' : 'text-cyber-blue'
                }`}>
                  {el.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
