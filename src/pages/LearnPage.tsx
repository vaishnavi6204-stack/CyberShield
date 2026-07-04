import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Lock,
  Play,
  CheckCircle,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { modules } from '../data/moduleData';
import { useProgress } from '../hooks/useProgress';

export default function LearnPage() {
  const { getLessonProgress, isLessonUnlocked } = useProgress();
  const allLessonIds = modules.map(m => m.lessonId);

  return (
    <div className="min-h-screen bg-cyber-dark">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-garamond text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-6">
              Learning Modules
            </h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
              Structured courses designed for beginners. Build your cybersecurity knowledge step by step.
            </p>
          </motion.div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => {
              const lessonProgress = getLessonProgress(module.lessonId);
              const isUnlocked = isLessonUnlocked(module.lessonId, allLessonIds);
              const isCompleted = lessonProgress.completed && lessonProgress.quizPassed;

              const colorClass = module.color === 'cyber-blue' ? 'text-cyber-blue bg-cyber-blue/20' :
                module.color === 'cyber-cyan' ? 'text-cyber-cyan bg-cyber-cyan/20' :
                module.color === 'cyber-green' ? 'text-cyber-green bg-cyber-green/20' :
                module.color === 'yellow-400' ? 'text-yellow-400 bg-yellow-400/20' :
                module.color === 'red-400' ? 'text-red-400 bg-red-400/20' :
                module.color === 'purple-400' ? 'text-purple-400 bg-purple-400/20' :
                module.color === 'orange-400' ? 'text-orange-400 bg-orange-400/20' :
                'text-emerald-400 bg-emerald-400/20';

              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                >
                  <Link
                    to={isUnlocked ? `/lesson/${module.lessonId}` : '#'}
                    className={`block glass-card rounded-2xl p-6 group ${!isUnlocked ? 'cursor-not-allowed opacity-60' : ''}`}
                    onClick={(e) => !isUnlocked && e.preventDefault()}
                  >
                    {/* Status Badge */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${colorClass.split(' ')[1]} flex items-center justify-center module-icon`}>
                        <module.icon className={colorClass.split(' ')[0]} size={24} strokeWidth={1.5} />
                      </div>
                      <div className="text-right">
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-cyber-green/20 text-cyber-green">
                            <CheckCircle size={12} />
                            Done
                          </span>
                        ) : !isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-white/10 text-white/40">
                            <Lock size={12} />
                            Locked
                          </span>
                        ) : lessonProgress.quizScore !== null ? (
                          <span className="text-xs px-2 py-1 rounded-full bg-yellow-400/20 text-yellow-400">
                            In Progress
                          </span>
                        ) : (
                          <span className="text-xs text-white/40">
                            {module.lessons} lessons
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-white text-lg font-medium mb-2 group-hover:text-cyber-cyan transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-white/60 font-light text-sm leading-relaxed mb-4">
                      {module.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-white/40 text-xs font-light flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${isCompleted ? 'bg-cyber-green' : isUnlocked ? 'bg-cyber-blue' : 'bg-white/20'}`} />
                        {module.duration}
                      </span>
                      {isUnlocked ? (
                        <span className="text-cyber-blue text-xs uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                          {isCompleted ? 'Review' : 'Start'}
                          <Play size={12} />
                        </span>
                      ) : (
                        <span className="text-white/30 text-xs">
                          Complete previous
                        </span>
                      )}
                    </div>

                    {/* Quiz Score if available */}
                    {lessonProgress.quizScore !== null && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-white/60">Last Quiz Score</span>
                          <span className={lessonProgress.quizPassed ? 'text-cyber-green' : 'text-yellow-400'}>
                            {lessonProgress.quizScore}/{module.lessons > 10 ? 5 : 5}
                          </span>
                        </div>
                      </div>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Learning Path Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 sm:mt-16"
          >
            <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
              <h3 className="text-white text-xl font-medium mb-2">
                Sequential Learning Path
              </h3>
              <p className="text-white/60 font-light text-sm mb-4">
                Modules are unlocked as you progress. Complete each lesson and pass the quiz to unlock the next module.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {modules.map((module, index) => (
                  <div key={module.id} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-cyber-blue/20 flex items-center justify-center text-cyber-blue text-sm font-medium">
                      {index + 1}
                    </div>
                    {index < modules.length - 1 && (
                      <div className="w-4 h-0.5 bg-white/20" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
