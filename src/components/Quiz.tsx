import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, RotateCcw, ChevronRight, CheckCircle, XCircle, GraduationCap } from 'lucide-react';

const quizQuestions = [
  {
    question: 'What is the primary purpose of a firewall?',
    options: [
      'To speed up your internet connection',
      'To monitor and control network traffic',
      'To encrypt all your files',
      'To manage your passwords',
    ],
    correctAnswer: 1,
    explanation: 'A firewall monitors incoming and outgoing network traffic and decides whether to allow or block specific traffic based on a defined set of security rules.',
  },
  {
    question: 'Which of the following is the strongest password?',
    options: [
      'password123',
      'John1990',
      'J0hn$mith2024!Secure',
      'jsmith',
    ],
    correctAnswer: 2,
    explanation: 'A strong password includes a mix of uppercase/lowercase letters, numbers, and special characters. "J0hn$mith2024!Secure" has the best combination.',
  },
  {
    question: 'What is phishing?',
    options: [
      'A method to catch fish using computers',
      'A type of computer virus',
      'A fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity',
      'A way to protect your computer',
    ],
    correctAnswer: 2,
    explanation: 'Phishing is a cybercrime where targets are contacted by email, telephone or text message by someone posing as a legitimate institution to lure them into providing sensitive data.',
  },
  {
    question: 'What does HTTPS stand for?',
    options: [
      'HyperText Transfer Protocol Secure',
      'High Tech Transfer Protocol System',
      'HyperText Transmission Protected System',
      'Home Technical Transfer Protocol Secure',
    ],
    correctAnswer: 0,
    explanation: 'HTTPS (HyperText Transfer Protocol Secure) is the secure version of HTTP, using encryption to protect data transmitted between your browser and websites.',
  },
  {
    question: 'What should you do if you receive a suspicious email asking for personal information?',
    options: [
      'Reply immediately with the requested information',
      'Click on any links to verify the sender',
      'Ignore it and report it as phishing',
      'Forward it to all your contacts',
    ],
    correctAnswer: 2,
    explanation: 'Never respond to suspicious emails asking for personal information. The safest action is to ignore it and report it as phishing to help protect others.',
  },
  {
    question: 'What is two-factor authentication (2FA)?',
    options: [
      'Using two computers to log in',
      'Having two different passwords',
      'A security process requiring two different authentication methods',
      'Logging in twice in a row',
    ],
    correctAnswer: 2,
    explanation: 'Two-factor authentication adds an extra layer of security by requiring two different types of verification, typically something you know (password) and something you have (phone).',
  },
  {
    question: 'What is ransomware?',
    options: [
      'Software that protects your computer for a fee',
      'Malware that encrypts files and demands payment',
      'A type of antivirus program',
      'A way to store important documents',
    ],
    correctAnswer: 1,
    explanation: 'Ransomware is malicious software that encrypts a victim\'s files and demands payment (ransom) for the decryption key.',
  },
  {
    question: 'Why is it important to keep software updated?',
    options: [
      'To get new features only',
      'Updates often fix security vulnerabilities',
      'Old software works perfectly fine',
      'Updates only matter for antivirus programs',
    ],
    correctAnswer: 1,
    explanation: 'Software updates frequently include security patches that fix vulnerabilities which hackers could exploit. Keeping software updated is crucial for security.',
  },
];

export default function Quiz() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question = quizQuestions[currentQuestion];

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === question.correctAnswer) {
      setScore(score + 1);
    }

    setShowResult(false);
    setSelectedAnswer(null);

    if (currentQuestion + 1 < quizQuestions.length) {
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
      return selectedAnswer === index ? 'selected' : '';
    }
    if (index === question.correctAnswer) return 'correct';
    if (selectedAnswer === index && index !== question.correctAnswer) return 'incorrect';
    return '';
  };

  return (
    <section id="quiz" className="relative py-20 sm:py-28 md:py-32 bg-cyber-darker">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="font-garamond text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-6">
            Quick Knowledge Check
          </h2>
          <p className="text-white/70 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Test your cybersecurity awareness with this quick quiz. For full lessons, visit our learning modules.
          </p>
        </motion.div>

        {/* Quiz Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {!quizCompleted ? (
              <motion.div
                key="quiz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-2xl p-6 md:p-8"
              >
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-white/60">
                      Question {currentQuestion + 1} of {quizQuestions.length}
                    </span>
                    <span className="text-cyber-cyan">
                      {score} correct
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyber-blue to-cyber-green transition-all duration-300"
                      style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question */}
                <div className="mb-8">
                  <h3 className="text-white text-xl md:text-2xl font-medium mb-2">
                    {question.question}
                  </h3>
                </div>

                {/* Options */}
                <div className="space-y-3 mb-6">
                  {question.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      className={`quiz-option w-full text-left p-4 rounded-xl border border-white/10 text-white/80 hover:text-white transition-all ${getAnswerClass(index)}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-sm font-medium">
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className="text-sm md:text-base">{option}</span>
                        {showResult && index === question.correctAnswer && (
                          <CheckCircle className="ml-auto text-cyber-green" size={20} />
                        )}
                        {showResult && selectedAnswer === index && index !== question.correctAnswer && (
                          <XCircle className="ml-auto text-red-400" size={20} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Explanation */}
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <p className="text-white/70 text-sm">{question.explanation}</p>
                  </motion.div>
                )}

                {/* Submit Button */}
                <div className="flex justify-end">
                  {!showResult ? (
                    <button
                      onClick={() => setShowResult(true)}
                      disabled={selectedAnswer === null}
                      className={`liquid-glass rounded-full px-6 py-3 text-white/90 uppercase tracking-wider text-sm font-light flex items-center gap-2 ${
                        selectedAnswer === null ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      Check Answer
                      <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="liquid-glass rounded-full px-6 py-3 text-white/90 uppercase tracking-wider text-sm font-light flex items-center gap-2"
                    >
                      {currentQuestion + 1 === quizQuestions.length ? 'See Results' : 'Next Question'}
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-2xl p-8 md:p-12 text-center"
              >
                <div className="mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cyber-green/10 mb-6">
                    <Trophy className="text-cyber-green" size={40} />
                  </div>
                  <h3 className="text-white text-2xl md:text-3xl font-medium mb-2">
                    Quiz Completed!
                  </h3>
                  <p className="text-white/70">
                    You scored {score} out of {quizQuestions.length}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="text-5xl md:text-6xl font-garamond gradient-text mb-4">
                    {Math.round((score / quizQuestions.length) * 100)}%
                  </div>
                  <p className="text-white/60 text-sm">
                    {score === quizQuestions.length
                      ? 'Perfect score! You have excellent cybersecurity awareness!'
                      : score >= quizQuestions.length * 0.7
                      ? 'Great job! You have a solid understanding of cybersecurity basics.'
                      : 'Good attempt! Consider reviewing the learning modules to improve.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={resetQuiz}
                    className="liquid-glass rounded-full px-8 py-3 text-white/90 uppercase tracking-wider text-sm font-light flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={16} />
                    Retake Quiz
                  </button>
                  <Link
                    to="/learn"
                    className="rounded-full px-8 py-3 bg-cyber-blue/20 text-cyber-blue uppercase tracking-wider text-sm font-light flex items-center justify-center gap-2 hover:bg-cyber-blue/30 transition-colors"
                  >
                    <GraduationCap size={16} />
                    Full Lessons
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
