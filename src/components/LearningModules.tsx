import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Lock, CheckCircle, Play } from 'lucide-react';
import { modules } from '../data/moduleData';
import { useProgress } from '../hooks/useProgress';

export default function LearningModules() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { getLessonProgress, isLessonUnlocked, getCompletedCount } = useProgress();
  const allLessonIds = modules.map(m => m.lessonId);

  return (
    <section id="learn" className="relative py-24 sm:py-32 md:py-40 bg-cyber-darker overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-blue/[0.02] rounded-full blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16 sm:mb-20 md:mb-24"
        >
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6"
          >
            <div className="w-1 h-1 rounded-full bg-cyber-green" />
            <span className="text-[10px] text-white/50 uppercase tracking-[0.2em]">Learning Path</span>
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-6 tracking-tight">
            Learning Modules
          </h2>
          <p className="text-white/50 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Structured courses designed for beginners. Build your cybersecurity knowledge step by step.
          </p>
        </motion.div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-12 sm:mb-16">
          {modules.map((module, index) => {
            const lessonProgress = getLessonProgress(module.lessonId);
            const isUnlocked = isLessonUnlocked(module.lessonId, allLessonIds);
            const isCompleted = lessonProgress.completed && lessonProgress.quizPassed;

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.06 }}
              >
                <Link
                  to={isUnlocked ? `/lesson/${module.lessonId}` : '#'}
                  className={`block group cursor-pointer ${!isUnlocked ? 'pointer-events-none' : ''}`}
                  onClick={(e) => !isUnlocked && e.preventDefault()}
                >
                  <div className={`glass-card rounded-2xl p-5 sm:p-6 h-full ${!isUnlocked ? 'opacity-40' : ''}`}>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4 sm:mb-5">
                      <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center module-icon ${
                        isCompleted
                          ? 'bg-cyber-green/10'
                          : isUnlocked
                          ? 'bg-gradient-to-br from-cyber-blue/20 to-cyber-green/10'
                          : 'bg-white/5'
                      }`}>
                        {module.icon && (
                          <module.icon
                            size={22}
                            strokeWidth={1.5}
                            className={`module-icon ${
                              isCompleted
                                ? 'text-cyber-green'
                                : isUnlocked
                                ? 'text-cyber-cyan'
                                : 'text-white/30'
                            }`}
                          />
                        )}
                      </div>

                      {/* Status Badge */}
                      <div>
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full bg-cyber-green/10 text-cyber-green border border-cyber-green/20">
                            <CheckCircle size={10} />
                            Complete
                          </span>
                        ) : isUnlocked ? (
                          <span className="text-[10px] text-cyber-cyan/60 font-light">
                            {module.lessons} lessons
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-white/40 border border-white/10">
                            <Lock size={10} />
                            Locked
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-white text-sm sm:text-base font-medium mb-2 group-hover:text-cyber-cyan transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-white/50 font-light text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">
                      {module.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                      <div className="flex items-center gap-1.5 text-white/40 text-[10px] sm:text-xs">
                        <Clock size={12} />
                        {module.duration}
                      </div>

                      <div className={`flex items-center gap-1 text-[10px] sm:text-xs uppercase tracking-wider font-light ${
                        isCompleted
                          ? 'text-cyber-green'
                          : isUnlocked
                          ? 'text-cyber-blue'
                          : 'text-white/30'
                      } group-hover:translate-x-0.5 transition-transform`}>
                        {isCompleted ? (
                          'Review'
                        ) : isUnlocked ? (
                          <>
                            <Play size={10} className="mr-0.5" />
                            Start
                          </>
                        ) : (
                          'Unlock'
                        )}
                        {isUnlocked && <ArrowRight size={10} className="transition-transform group-hover:translate-x-0.5" />}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass-card rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/5 via-transparent to-cyber-green/5 pointer-events-none" />

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <span className="text-2xl sm:text-3xl font-display gradient-text">{getCompletedCount()}</span>
                  <span className="text-white/40 text-xs sm:text-sm">of {modules.length} modules</span>
                </div>
                <h3 className="text-white text-base sm:text-lg md:text-xl font-medium mb-1 sm:mb-2">
                  Track Your Progress
                </h3>
                <p className="text-white/50 font-light text-xs sm:text-sm">
                  {getCompletedCount() > 0
                    ? 'Great progress! Keep learning to complete your certification.'
                    : 'Complete all modules to earn your CyberShield certification.'}
                </p>
              </div>

              <Link
                to="/dashboard"
                className="liquid-glass rounded-full px-6 sm:px-8 py-2.5 sm:py-3 text-white/90 uppercase tracking-wider text-xs font-light whitespace-nowrap inline-flex items-center gap-2"
              >
                View Dashboard
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
