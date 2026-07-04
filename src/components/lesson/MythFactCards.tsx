import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check, Shuffle } from 'lucide-react';

interface MythFactCardsProps {
  cards: {
    myth: string;
    fact: string;
  }[];
}

export default function MythFactCards({ cards }: MythFactCardsProps) {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-purple-400/20 flex items-center justify-center">
          <Shuffle className="text-purple-400" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Myth vs Fact</h2>
        <span className="text-white/40 text-[10px] sm:text-xs">Tap to reveal</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {cards.map((card, index) => {
          const isFlipped = flippedCards.has(index);
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.05 }}
              className="relative cursor-pointer perspective-1000"
              onClick={() => toggleCard(index)}
              style={{ perspective: '1000px' }}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative"
              >
                {/* Front - Myth */}
                <div
                  className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border transition-all ${
                    isFlipped ? 'invisible' : ''
                  } bg-red-400/10 border-red-400/30`}
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-400/20 flex items-center justify-center">
                      <X className="text-red-400" size={12} />
                    </div>
                    <span className="text-red-400 text-[10px] sm:text-xs uppercase tracking-wider">Myth</span>
                  </div>
                  <p className="text-white/80 text-xs sm:text-sm font-light">{card.myth}</p>
                  <p className="text-white/30 text-[10px] sm:text-xs mt-2">Tap to see the fact</p>
                </div>

                {/* Back - Fact */}
                <div
                  className={`absolute inset-0 p-3 sm:p-4 rounded-lg sm:rounded-xl border bg-cyber-green/10 border-cyber-green/30 ${
                    !isFlipped ? 'invisible' : ''
                  }`}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyber-green/20 flex items-center justify-center">
                      <Check className="text-cyber-green" size={12} />
                    </div>
                    <span className="text-cyber-green text-[10px] sm:text-xs uppercase tracking-wider">Fact</span>
                  </div>
                  <p className="text-white/80 text-xs sm:text-sm font-light">{card.fact}</p>
                  <p className="text-white/30 text-[10px] sm:text-xs mt-2">Tap to see myth</p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
