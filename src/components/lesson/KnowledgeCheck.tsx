import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface KnowledgeCheckProps {
  questions: Question[];
}

export default function KnowledgeCheck({ questions }: KnowledgeCheckProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question = questions[currentQuestion];

  const handleAnswerSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    if (selectedAnswer === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setShowResult(false);
    setSelectedAnswer(null);
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const getAnswerClass = (index: number) => {
    if (!showResult) {
      return selectedAnswer === index
        ? 'bg-cyber-blue/10 border-cyber-blue/30 text-white'
        : 'bg-white/[0.02] border-white/[0.06] text-white/70 hover:bg-white/[0.04]';
    }
    if (index === question.correctAnswer) {
      return 'bg-cyber-green/10 border-cyber-green/30 text-cyber-green';
    }
    if (selectedAnswer === index && index !== question.correctAnswer) {
      return 'bg-red-400/10 border-red-400/30 text-red-400';
    }
    return 'bg-white/[0.02] border-white/[0.04] text-white/40';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border-l-[3px] border-l-cyber-blue"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5 sm:mb-6 md:mb-8">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-cyber-blue/10 flex items-center justify-center">
            <HelpCircle className="text-cyber-blue" size={18} />
          </div>
          <div>
            <h2 className="text-white text-sm sm:text-base md:text-lg font-medium">Knowledge Check</h2>
            {!quizCompleted && (
              <p className="text-white/40 text-[10px] sm:text-xs">Test your understanding</p>
            )}
          </div>
        </div>

        {!quizCompleted && (
          <div className="text-right">
            <div className="text-white/70 text-xs sm:text-sm font-medium">
              {currentQuestion + 1}<span className="text-white/40">/{questions.length}</span>
            </div>
            <p className="text-white/30 text-[10px]">question</p>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!quizCompleted ? (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Progress */}
            <div className="mb-5 sm:mb-6">
              <div className="h-1 sm:h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-cyan rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="mb-5 sm:mb-6">
              <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                {question.question}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-3.5 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 ${getAnswerClass(index)}`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center text-[10px] sm:text-xs flex-shrink-0 ${
                      showResult && index === question.correctAnswer
                        ? 'border-cyber-green/40 bg-cyber-green/10'
                        : showResult && selectedAnswer === index && index !== question.correctAnswer
                        ? 'border-red-400/40 bg-red-400/10'
                        : selectedAnswer === index && !showResult
                        ? 'border-cyber-blue/40 bg-cyber-blue/10'
                        : 'border-white/10 bg-white/5'
                    }`}>
                      {showResult && index === question.correctAnswer ? (
                        <CheckCircle size={12} className="text-cyber-green" />
                      ) : showResult && selectedAnswer === index && index !== question.correctAnswer ? (
                        <XCircle size={12} className="text-red-400" />
                      ) : (
                        String.fromCharCode(65 + index)
                      )}
                    </div>
                    <span className="text-[11px] sm:text-xs md:text-sm leading-relaxed">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Explanation */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 sm:mb-6 p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
              >
                <p className="text-white/60 text-[11px] sm:text-xs leading-relaxed">{question.explanation}</p>
              </motion.div>
            )}

            {/* Action Button */}
            <div className="flex justify-end">
              {!showResult ? (
                <button
                  onClick={handleCheckAnswer}
                  disabled={selectedAnswer === null}
                  className={`flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-white text-xs sm:text-sm font-medium transition-all ${
                    selectedAnswer === null
                      ? 'bg-white/5 cursor-not-allowed opacity-40'
                      : 'bg-gradient-to-r from-cyber-blue to-cyber-cyan hover:opacity-90'
                  }`}
                >
                  Check Answer
                  <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-cyber-blue to-cyber-cyan text-white text-xs sm:text-sm font-medium hover:opacity-90 transition-all"
                >
                  {currentQuestion + 1 === questions.length ? 'Complete Quiz' : 'Next Question'}
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-8 sm:py-12"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-cyber-green/10 flex items-center justify-center mx-auto mb-5 sm:mb-6">
              <Trophy className="text-cyber-green" size={32} />
            </div>

            <h3 className="text-white text-lg sm:text-xl md:text-2xl font-display mb-2 sm:mb-3">
              Quiz Complete!
            </h3>

            <p className="text-white/50 text-xs sm:text-sm mb-3 sm:mb-4">
              You scored {score} out of {questions.length} questions
            </p>

            <div className="text-4xl sm:text-5xl md:text-6xl font-display gradient-text mb-6 sm:mb-8">
              {Math.round((score / questions.length) * 100)}%
            </div>

            <button
              onClick={resetQuiz}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/[0.04] text-white/70 text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all"
            >
              <RotateCcw size={14} />
              Try Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
