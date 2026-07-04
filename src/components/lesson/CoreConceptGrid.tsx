import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

interface CoreConcept {
  title: string;
  description: string;
  icon?: string;
}

interface CoreConceptGridProps {
  concepts: CoreConcept[];
}

export default function CoreConceptGrid({ concepts }: CoreConceptGridProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-cyber-cyan/20 flex items-center justify-center">
          <Layers className="text-cyber-cyan" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Core Concepts</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {concepts.map((concept, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
            className="group p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-cyber-blue/30 hover:bg-cyber-blue/5 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyber-blue/20 text-cyber-blue flex items-center justify-center text-[10px] sm:text-xs font-medium">
                {index + 1}
              </div>
              <h3 className="text-white text-xs sm:text-sm font-medium group-hover:text-cyber-cyan transition-colors">
                {concept.title}
              </h3>
            </div>
            <p className="text-white/60 text-[10px] sm:text-xs font-light leading-relaxed ml-7 sm:ml-8">
              {concept.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
