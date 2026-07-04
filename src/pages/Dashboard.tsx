import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Trophy,
  BookOpen,
  Target,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Clock,
  Lock,
  Play,
  Flame,
  Shield,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSupabaseProgress } from '../hooks/useSupabaseProgress';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const {
    modules,
    lessonProgress,
    stats,
    loading,
    error,
    getLessonProgress,
    saveLessonProgress,
    saveQuizAttempt,
  } = useSupabaseProgress();

  const {
    completedModules,
    totalModules,
    averageQuizScore,
    totalQuizAttempts,
    phishingScore,
    phishingAttempts,
    currentStreak,
    longestStreak,
  } = stats;

  // Check if lesson is unlocked (sequential learning)
  const isLessonUnlocked = (lessonId: string, allLessonIds: string[]): boolean => {
    const lessonIndex = allLessonIds.indexOf(lessonId);
    if (lessonIndex === 0) return true;

    const prevLessonId = allLessonIds[lessonIndex - 1];
    const prevProgress = getLessonProgress(prevLessonId);
    return prevProgress?.quiz_passed ?? false;
  };

  const overallProgress = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  // Find next incomplete lesson
  const allLessonIds = modules.map(m => m.lesson_id);
  const nextLesson = modules.find((m) => {
    const progress = getLessonProgress(m.lesson_id);
    const unlocked = isLessonUnlocked(m.lesson_id, allLessonIds);
    return unlocked && !(progress?.completed && progress.quiz_passed);
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-cyber-dark">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="animate-spin text-cyber-cyan mx-auto mb-4" size={32} />
            <p className="text-white/50 text-sm">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-cyber-dark">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="glass-card rounded-2xl p-8 text-center">
            <AlertTriangle className="text-red-400 mx-auto mb-4" size={32} />
            <h2 className="text-white text-xl mb-2">Error Loading Dashboard</h2>
            <p className="text-white/50 text-sm">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 rounded-lg bg-cyber-blue/20 text-cyber-blue"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-dark">
      <Navigation />

      <main className="pt-24 pb-16 sm:pt-28 md:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 sm:mb-12"
          >
            {/* Welcome */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/50 text-xs sm:text-sm mb-2 uppercase tracking-wider">Welcome back</p>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-3 tracking-tight">
                  {profile?.full_name || user?.email?.split('@')[0] || 'Learner'}
                </h1>
                <p className="text-white/50 font-light text-sm sm:text-base">
                  Track your cybersecurity learning journey. Complete all modules to earn your CyberShield certification.
                </p>
              </div>

              {/* Streak Badge */}
              {currentStreak > 0 && (
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400/10 border border-amber-400/20">
                  <Flame className="text-amber-400" size={18} />
                  <div className="text-right">
                    <div className="text-amber-400 font-medium text-sm">{currentStreak} day streak</div>
                    <div className="text-amber-400/50 text-[10px]">Best: {longestStreak}</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-cyber-blue/10 flex items-center justify-center">
                  <BookOpen className="text-cyber-blue" size={18} />
                </div>
                <span className="text-cyber-blue text-xl sm:text-2xl font-display">{totalModules}</span>
              </div>
              <p className="text-white/50 text-[10px] sm:text-xs font-light">Total Modules</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-cyber-green/10 flex items-center justify-center">
                  <CheckCircle className="text-cyber-green" size={18} />
                </div>
                <span className="text-cyber-green text-xl sm:text-2xl font-display">{completedModules}</span>
              </div>
              <p className="text-white/50 text-[10px] sm:text-xs font-light">Completed</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
                  <Target className="text-cyber-cyan" size={18} />
                </div>
                <span className="text-cyber-cyan text-xl sm:text-2xl font-display">{averageQuizScore}%</span>
              </div>
              <p className="text-white/50 text-[10px] sm:text-xs font-light">Avg Quiz Score</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-purple-400/10 flex items-center justify-center">
                  <Shield className="text-purple-400" size={18} />
                </div>
                <span className="text-purple-400 text-xl sm:text-2xl font-display">
                  {phishingScore !== null ? `${phishingScore}%` : '-'}
                </span>
              </div>
              <p className="text-white/50 text-[10px] sm:text-xs font-light">Phishing Score</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 col-span-2 lg:col-span-1"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-amber-400/10 flex items-center justify-center">
                  <TrendingUp className="text-amber-400" size={18} />
                </div>
                <span className="text-amber-400 text-xl sm:text-2xl font-display">{overallProgress}%</span>
              </div>
              <p className="text-white/50 text-[10px] sm:text-xs font-light">Overall Progress</p>
            </motion.div>
          </div>

          {/* Continue Learning Banner */}
          {nextLesson && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mb-8 sm:mb-12"
            >
              <div className="glass-card rounded-2xl p-5 sm:p-6 md:p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/5 via-transparent to-cyber-green/5 pointer-events-none" />

                <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-cyber-blue/10 flex items-center justify-center flex-shrink-0">
                      <Play className="text-cyber-blue" size={24} />
                    </div>
                    <div>
                      <p className="text-cyber-cyan/70 text-[10px] uppercase tracking-wider mb-1">Continue Learning</p>
                      <h3 className="text-white text-base sm:text-lg md:text-xl font-medium">{nextLesson.title}</h3>
                      <p className="text-white/50 text-xs sm:text-sm mt-0.5">
                        {nextLesson.duration} remaining
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/lesson/${nextLesson.lesson_id}`}
                    className="liquid-glass rounded-full px-6 sm:px-8 py-2.5 sm:py-3 text-white/90 uppercase tracking-wider text-xs sm:text-sm font-light inline-flex items-center gap-2 group whitespace-nowrap"
                  >
                    Resume
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* Progress Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card rounded-2xl p-5 sm:p-6 md:p-8 mb-8 sm:mb-12"
          >
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-white text-base sm:text-lg md:text-xl font-medium">Learning Progress</h2>
              <span className="text-white/50 text-xs sm:text-sm">
                {completedModules}/{totalModules} modules
              </span>
            </div>

            <div className="h-2 sm:h-3 bg-white/[0.04] rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                className="h-full bg-gradient-to-r from-cyber-blue to-cyber-green rounded-full"
              />
            </div>

            {completedModules === totalModules && totalModules > 0 && (
              <div className="mt-6 p-4 sm:p-5 bg-cyber-green/10 rounded-xl text-center border border-cyber-green/20">
                <Trophy className="text-cyber-green mx-auto mb-2" size={28} />
                <p className="text-cyber-green font-medium text-sm sm:text-base">Congratulations! You have completed all modules!</p>
                <p className="text-white/50 text-xs sm:text-sm mt-1">Your CyberShield certificate is ready.</p>
              </div>
            )}
          </motion.div>

          {/* Module List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2 className="text-white text-base sm:text-lg md:text-xl font-medium mb-4 sm:mb-6">All Modules</h2>

            {modules.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center">
                <BookOpen className="text-white/30 mx-auto mb-4" size={32} />
                <p className="text-white/50">No modules available yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {modules.map((module, index) => {
                  const progress = getLessonProgress(module.lesson_id);
                  const isUnlocked = isLessonUnlocked(module.lesson_id, allLessonIds);
                  const isCompleted = progress?.completed && progress.quiz_passed;

                  return (
                    <motion.div
                      key={module.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.04 }}
                    >
                      <Link
                        to={isUnlocked ? `/lesson/${module.lesson_id}` : '#'}
                        className={`block glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 group ${!isUnlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={(e) => !isUnlocked && e.preventDefault()}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-cyber-blue/10 flex items-center justify-center flex-shrink-0">
                              {isCompleted ? (
                                <CheckCircle className="text-cyber-green" size={18} />
                              ) : isUnlocked ? (
                                <Play className="text-cyber-blue" size={16} />
                              ) : (
                                <Lock className="text-white/30" size={16} />
                              )}
                            </div>
                            <div>
                              <h3 className="text-white text-sm sm:text-base font-medium group-hover:text-cyber-cyan transition-colors">
                                {module.title}
                              </h3>
                              <p className="text-white/50 text-xs line-clamp-2 mt-0.5 hidden sm:block">
                                {module.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[10px] sm:text-xs text-white/40">
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {module.duration}
                          </span>
                          {progress?.quiz_score !== null && progress?.quiz_score !== undefined && (
                            <span className={progress?.quiz_passed ? 'text-cyber-green' : 'text-amber-400'}>
                              Quiz: {progress.quiz_score}/{progress.quiz_total}
                            </span>
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
