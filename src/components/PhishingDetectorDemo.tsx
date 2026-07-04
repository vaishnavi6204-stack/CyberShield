import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Mail,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Eye,
  Clock,
  ArrowRight,
} from 'lucide-react';

interface PhishingEmail {
  id: number;
  senderName: string;
  senderEmail: string;
  subject: string;
  body: string;
  isPhishing: boolean;
  suspiciousIndicators?: string[];
  safetyIndicators?: string[];
  explanation: string;
}

const phishingEmails: PhishingEmail[] = [
  {
    id: 1,
    senderName: 'Security Team',
    senderEmail: 'alert@bank-secure-verify.xyz',
    subject: 'URGENT: Your account will be suspended in 24 hours!',
    body: `Dear Valued Customer,

We have detected unusual activity on your account. To prevent suspension, you must verify your identity immediately.

Click here to verify: https://bank-secure-verify.xyz/login

If you do not verify within 24 hours, your account will be permanently locked.

Security Team`,
    isPhishing: true,
    suspiciousIndicators: [
      'Suspicious domain (.xyz instead of official bank domain)',
      'Creates false urgency with 24-hour threat',
      'Generic greeting instead of your name',
      'Asks you to click a link to verify account',
      'Threatens account suspension',
    ],
    explanation: 'This is a classic phishing attempt. Real banks never ask you to verify accounts via external links with threats of suspension. The .xyz domain is suspicious, and the urgent language is designed to make you act without thinking.',
  },
  {
    id: 2,
    senderName: 'HR Department',
    senderEmail: 'hr@company.com',
    subject: 'Updated Holiday Schedule for 2026',
    body: `Hi Everyone,

Please find attached the updated holiday schedule for 2026. Key changes include:

- Memorial Day: May 26th (office closed)
- Independence Day: July 4th (office closed)
- Thanksgiving: November 26-27th (office closed)

Please contact HR if you have any questions.

Best regards,
HR Department`,
    isPhishing: false,
    safetyIndicators: [
      'Official company email domain',
      'No urgent or threatening language',
      'Does not ask for personal information',
      'Does not contain suspicious links',
      'Normal workplace communication',
    ],
    explanation: 'This is a legitimate workplace email. It uses the official company domain, contains no urgent threats, does not request personal information, and represents normal HR communication.',
  },
  {
    id: 3,
    senderName: 'Prize Notification',
    senderEmail: 'winner@lucky-prize-center.net',
    subject: 'Congratulations! You won $1,000,000!!!',
    body: `CONGRATULATIONS!!!

You have been selected as the WINNER of our international lottery!

To claim your $1,000,000 prize:
1. Reply with your full name and address
2. Provide your bank account for transfer
3. Pay small processing fee of $50

ACT NOW! Offer expires in 48 hours!

Lucky Prize Center`,
    isPhishing: true,
    suspiciousIndicators: [
      'Too good to be true offer',
      'Asks for bank account information',
      'Requests upfront payment (processing fee)',
      'Uses excessive exclamation marks',
      'Creates false time pressure',
      'You never entered any lottery',
    ],
    explanation: 'This is a lottery scam. You cannot win a lottery you never entered. Legitimate organizations never ask for bank details or upfront fees to claim prizes. The excessive punctuation and urgency are red flags.',
  },
  {
    id: 4,
    senderName: 'Password Security',
    senderEmail: 'security@example.com',
    subject: 'Your password was successfully changed',
    body: `Hello,

This email confirms that your password was successfully changed on your account.

If you made this change, no further action is required.

If you did NOT make this change, please contact our support team immediately at support@example.com or call us at our official number listed on our website.

Security Team`,
    isPhishing: false,
    safetyIndicators: [
      'Legitimate password change notification',
      'Does not include suspicious links',
      'Advises contacting support through official channels',
      'No urgent threats or demands',
      'Professional communication style',
    ],
    explanation: 'This is a legitimate security notification. It confirms an action without asking you to click links. It provides proper guidance if you did not make the change, directing you to contact support through official channels.',
  },
  {
    id: 5,
    senderName: 'Delivery Services',
    senderEmail: 'tracking@fedx-delivery.com',
    subject: 'Package Delivery Failed - Action Required Immediately',
    body: `Dear Customer,

Your package could not be delivered due to incorrect address.

To reschedule delivery, confirm your details:
hxxps://fedx-delivery-reschedule.com/confirm

Please provide:
- Full name
- Address
- Phone number
- Credit card for redelivery fee

If not confirmed within 12 hours, package will be returned.

Delivery Team`,
    isPhishing: true,
    suspiciousIndicators: [
      'Misspelled domain (fedx instead of fedex)',
      'Asks for credit card information',
      'Creates artificial urgency (12 hours)',
      'Requests personal information via email',
      'Link does not match official carrier website',
    ],
    explanation: 'This is a delivery scam. The domain "fedx" is intentionally misspelled to mimic FedEx. Legitimate delivery services never ask for credit card information or payment via email links. Always track packages through the official carrier website.',
  },
  {
    id: 6,
    senderName: 'IT Support',
    senderEmail: 'support@university.edu',
    subject: 'Campus WiFi Maintenance Notice',
    body: `Dear Students and Faculty,

Campus WiFi will undergo maintenance this Saturday from 6:00 AM to 10:00 AM.

During this time, some buildings may experience temporary connectivity issues.

Affected buildings:
- Science Hall
- Library
- Student Center

Please plan accordingly. No action is required on your part.

IT Support Team`,
    isPhishing: false,
    safetyIndicators: [
      'Official university email domain',
      'No urgent threats or demands',
      'Does not request personal information',
      'Clear, professional communication',
      'No suspicious links',
    ],
    explanation: 'This is a legitimate IT notification. It uses the official university domain, provides factual information without urgency, does not request personal information, and requires no action from recipients.',
  },
];

export default function PhishingDetectorDemo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentEmailIndex, setCurrentEmailIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'safe' | 'suspicious' | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentEmail = phishingEmails[currentEmailIndex];
  const isCorrect = selectedAnswer === 'suspicious' ? currentEmail.isPhishing : !currentEmail.isPhishing ? false : selectedAnswer === 'safe';

  const handleAnswer = (answer: 'safe' | 'suspicious') => {
    if (showFeedback) return;
    setSelectedAnswer(answer);

    if (
      (answer === 'suspicious' && currentEmail.isPhishing) ||
      (answer === 'safe' && !currentEmail.isPhishing)
    ) {
      setScore(score + 1);
    }

    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentEmailIndex + 1 < phishingEmails.length) {
      setCurrentEmailIndex(currentEmailIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentEmailIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <section className="relative py-20 sm:py-28 md:py-32 bg-cyber-dark">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-cyber-blue/10 text-cyber-blue text-[10px] sm:text-xs uppercase tracking-wider mb-4 sm:mb-6">
            <Shield size={12} className="sm:w-3.5 sm:h-3.5" />
            Interactive Training
          </div>
          <h2 className="font-garamond text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white mb-3 sm:mb-4 md:mb-6">
            Phishing Email Detector
          </h2>
          <p className="text-white/70 font-light max-w-2xl mx-auto text-xs sm:text-sm md:text-base lg:text-lg px-2">
            Practice identifying phishing emails. Analyze each email and decide if it is Safe or Suspicious.
          </p>
        </motion.div>

        {/* Quiz Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {!quizCompleted ? (
              <motion.div
                key="quiz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Progress Bar */}
                <div className="mb-4 sm:mb-6">
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                    <span className="text-white/60">
                      Email {currentEmailIndex + 1} of {phishingEmails.length}
                    </span>
                    <span className="text-cyber-cyan font-medium">
                      Score: {score}
                    </span>
                  </div>
                  <div className="h-1.5 sm:h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyber-blue to-cyber-green transition-all duration-500"
                      style={{ width: `${((currentEmailIndex + 1) / phishingEmails.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Email Card */}
                <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden">
                  {/* Email Header */}
                  <div className="bg-white/5 border-b border-white/10 p-3 sm:p-4 md:p-6">
                    <div className="flex items-start sm:items-center justify-between gap-2 sm:gap-0">
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          showFeedback && currentEmail.isPhishing
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-cyber-blue/20 text-cyber-blue'
                        }`}>
                          <Mail size={16} className="sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-white font-medium text-xs sm:text-sm md:text-base flex items-center gap-1 sm:gap-2 truncate">
                            <span className="truncate">{currentEmail.senderName}</span>
                            {showFeedback && currentEmail.isPhishing && (
                              <AlertTriangle className="text-red-400 flex-shrink-0" size={14} />
                            )}
                          </div>
                          <div className={`text-[10px] sm:text-xs md:text-sm font-light truncate ${
                            showFeedback && currentEmail.isPhishing
                              ? 'text-red-400'
                              : 'text-white/60'
                          }`}>
                            {currentEmail.senderEmail}
                          </div>
                        </div>
                      </div>
                      <div className="text-white/40 text-[10px] sm:text-xs flex items-center gap-1 flex-shrink-0">
                        <Clock size={10} className="sm:w-3 sm:h-3" />
                        Today
                      </div>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="border-b border-white/10 p-3 sm:p-4 md:p-6">
                    <div className="text-white font-medium text-xs sm:text-sm md:text-base">
                      Subject: <span className="font-light">{currentEmail.subject}</span>
                    </div>
                  </div>

                  {/* Email Body */}
                  <div className="p-3 sm:p-4 md:p-6">
                    <pre className="text-white/80 font-light text-xs sm:text-sm md:text-base whitespace-pre-wrap font-sans leading-relaxed sm:leading-relaxed">
                      {currentEmail.body}
                    </pre>
                  </div>

                  {/* Feedback Section */}
                  <AnimatePresence>
                    {showFeedback && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`border-t ${
                          isCorrect ? 'border-cyber-green/30 bg-cyber-green/5' : 'border-red-500/30 bg-red-500/5'
                        }`}
                      >
                        <div className="p-3 sm:p-4 md:p-6">
                          {/* Result */}
                          <div className="flex items-center gap-2 mb-3 sm:mb-4">
                            {isCorrect ? (
                              <>
                                <CheckCircle className="text-cyber-green flex-shrink-0" size={18} />
                                <span className="text-cyber-green font-medium text-sm sm:text-base">Correct!</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="text-red-400 flex-shrink-0" size={18} />
                                <span className="text-red-400 font-medium text-sm sm:text-base">Incorrect</span>
                              </>
                            )}
                            <span className="text-white/60 text-xs sm:text-sm">
                              This email is {currentEmail.isPhishing ? 'suspicious (phishing)' : 'safe (legitimate)'}.
                            </span>
                          </div>

                          {/* Explanation */}
                          <p className="text-white/70 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                            {currentEmail.explanation}
                          </p>

                          {/* Indicators */}
                          {currentEmail.isPhishing && currentEmail.suspiciousIndicators && (
                            <div className="mb-3 sm:mb-4">
                              <div className="text-red-400 text-[10px] sm:text-xs uppercase tracking-wider mb-2 flex items-center gap-1">
                                <AlertTriangle size={10} className="sm:w-3 sm:h-3" />
                                Warning Signs
                              </div>
                              <ul className="space-y-1">
                                {currentEmail.suspiciousIndicators.map((indicator, idx) => (
                                  <li key={idx} className="text-white/60 text-[10px] sm:text-xs md:text-sm flex items-start gap-2">
                                    <span className="text-red-400 mt-0.5">-</span>
                                    <span>{indicator}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {!currentEmail.isPhishing && currentEmail.safetyIndicators && (
                            <div>
                              <div className="text-cyber-green text-[10px] sm:text-xs uppercase tracking-wider mb-2 flex items-center gap-1">
                                <CheckCircle size={10} className="sm:w-3 sm:h-3" />
                                Safe Indicators
                              </div>
                              <ul className="space-y-1">
                                {currentEmail.safetyIndicators.map((indicator, idx) => (
                                  <li key={idx} className="text-white/60 text-[10px] sm:text-xs md:text-sm flex items-start gap-2">
                                    <span className="text-cyber-green mt-0.5">+</span>
                                    <span>{indicator}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Buttons */}
                  <div className={`border-t border-white/10 p-3 sm:p-4 md:p-6 ${showFeedback ? 'bg-white/5' : ''}`}>
                    {!showFeedback ? (
                      <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                        <button
                          onClick={() => handleAnswer('safe')}
                          className={`flex-1 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border ${
                            selectedAnswer === 'safe'
                              ? 'bg-cyber-green/20 border-cyber-green text-cyber-green'
                              : 'bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:border-white/30'
                          }`}
                        >
                          <CheckCircle size={14} className="sm:w-4 sm:h-4" />
                          Safe
                        </button>
                        <button
                          onClick={() => handleAnswer('suspicious')}
                          className={`flex-1 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border ${
                            selectedAnswer === 'suspicious'
                              ? 'bg-red-500/20 border-red-500 text-red-400'
                              : 'bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:border-white/30'
                          }`}
                        >
                          <AlertTriangle size={14} className="sm:w-4 sm:h-4" />
                          Suspicious
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={handleNext}
                        className="w-full py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-cyber-blue/20 text-cyber-blue text-xs sm:text-sm font-medium uppercase tracking-wider transition-colors hover:bg-cyber-blue/30 flex items-center justify-center gap-2"
                      >
                        {currentEmailIndex + 1 === phishingEmails.length ? 'See Results' : 'Next Email'}
                        <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Tips */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-4 sm:mt-6 flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10"
                >
                  <Eye className="text-cyber-cyan flex-shrink-0 mt-0.5 w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" size={14} />
                  <div className="text-[10px] sm:text-xs md:text-sm">
                    <span className="text-white/80 font-medium">Tip: </span>
                    <span className="text-white/60">
                      Look for suspicious sender addresses, urgent language, requests for personal information, and strange links.
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 text-center"
              >
                <div className="mb-6 sm:mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full mb-4 sm:mb-6 ${
                    score >= phishingEmails.length * 0.7
                      ? 'bg-cyber-green/20'
                      : score >= phishingEmails.length * 0.5
                      ? 'bg-yellow-500/20'
                      : 'bg-white/10'
                  }`}>
                    {score >= phishingEmails.length * 0.7 ? (
                      <Shield className="text-cyber-green w-8 h-8 sm:w-10 sm:h-10" size={32} />
                    ) : (
                      <AlertTriangle className="text-yellow-400 w-8 h-8 sm:w-10 sm:h-10" size={32} />
                    )}
                  </div>
                  <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-medium mb-2">
                    Training Complete!
                  </h3>
                  <p className="text-white/70 text-sm sm:text-base">
                    You identified {score} out of {phishingEmails.length} emails correctly.
                  </p>
                </div>

                <div className="mb-6 sm:mb-8">
                  <div className="text-4xl sm:text-5xl md:text-6xl font-garamond gradient-text mb-3 sm:mb-4">
                    {Math.round((score / phishingEmails.length) * 100)}%
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm md:text-base">
                    {score === phishingEmails.length
                      ? 'Excellent! You have strong phishing detection skills!'
                      : score >= phishingEmails.length * 0.7
                      ? 'Great job! You can identify most phishing attempts correctly.'
                      : score >= phishingEmails.length * 0.5
                      ? 'Good start! Practice more to improve your detection skills.'
                      : 'Keep learning! Review the warning signs to better protect yourself.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <button
                    onClick={resetQuiz}
                    className="liquid-glass rounded-full px-6 sm:px-8 py-2.5 sm:py-3 text-white/90 uppercase tracking-wider text-xs sm:text-sm font-light flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={14} className="sm:w-4 sm:h-4" />
                    Try Again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 sm:mt-8 text-center"
        >
          <p className="text-white/40 text-[10px] sm:text-xs">
            This is an educational awareness tool. All email samples are fictional and for training purposes only.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
