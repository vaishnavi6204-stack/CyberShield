import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Key,
  Link,
  CheckCircle,
  Book,
  AlertCircle,
  Eye,
  ChevronDown,
  ChevronUp,
  Lock,
} from 'lucide-react';

const securityChecklist = [
  { category: 'Account Security', items: [
    'Use unique passwords for each account',
    'Enable multi-factor authentication (MFA)',
    'Use a password manager',
    'Regularly review account permissions',
  ]},
  { category: 'Device Protection', items: [
    'Keep software and OS updated',
    'Install reputable antivirus software',
    'Enable device encryption',
    'Use a firewall',
  ]},
  { category: 'Safe Browsing', items: [
    'Check for HTTPS padlock icon',
    'Avoid clicking suspicious links',
    'Use a VPN on public WiFi',
    'Block pop-ups and trackers',
  ]},
  { category: 'Data Safety', items: [
    'Backup important files regularly',
    'Use secure cloud storage',
    'Encrypt sensitive documents',
    'Shred physical documents with personal info',
  ]},
];

const cyberTerms = [
  { term: 'Malware', definition: 'Malicious software designed to harm, exploit, or compromise computer systems.' },
  { term: 'Phishing', definition: 'Fraudulent attempts to obtain sensitive information by disguising as a trustworthy entity.' },
  { term: 'Encryption', definition: 'Converting data into a code to prevent unauthorized access during transmission.' },
  { term: 'Firewall', definition: 'A network security system that monitors and controls incoming and outgoing traffic.' },
  { term: 'VPN', definition: 'Virtual Private Network - encrypts your internet connection for privacy and security.' },
  { term: 'Ransomware', definition: 'Malware that encrypts files and demands payment for decryption.' },
  { term: 'Two-Factor Authentication', definition: 'Security process requiring two different authentication methods.' },
  { term: 'Social Engineering', definition: 'Manipulating people into divulging confidential information.' },
];

const phishingIndicators = [
  'Generic greetings instead of using your name',
  'Urgent language creating pressure to act quickly',
  'Suspicious sender email address (misspellings, odd domains)',
  'Links that don\'t match the text when hovered',
  'Requests for personal or financial information',
  'Poor grammar and spelling mistakes',
  'Threats of account suspension or legal action',
  'Offers that seem too good to be true',
];

export default function CyberTools() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [expandedGlossary, setExpandedGlossary] = useState<number | null>(null);
  const [expandedChecklist, setExpandedChecklist] = useState<number | null>(0);

  const getPasswordStrength = (pwd: string) => {
    let strength = 0;
    const checks = {
      length: pwd.length >= 12,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      numbers: /[0-9]/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
      noCommon: !['password', '123456', 'qwerty', 'admin'].some(common =>
        pwd.toLowerCase().includes(common)
      ),
    };

    Object.values(checks).forEach(passed => { if (passed) strength++; });

    if (strength <= 2) return { level: 'Weak', color: 'text-red-400', bg: 'bg-red-400', percent: 25 };
    if (strength <= 4) return { level: 'Fair', color: 'text-yellow-400', bg: 'bg-yellow-400', percent: 50 };
    if (strength <= 5) return { level: 'Good', color: 'text-cyber-blue', bg: 'bg-cyber-blue', percent: 75 };
    return { level: 'Strong', color: 'text-cyber-green', bg: 'bg-cyber-green', percent: 100 };
  };

  const passwordStrength = getPasswordStrength(password);

  return (
    <section id="tools" className="relative py-20 sm:py-28 md:py-32 bg-cyber-dark">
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
            Cyber Tools
          </h2>
          <p className="text-white/70 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Interactive tools and resources to help you stay secure online.
          </p>
        </motion.div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Password Strength Checker */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-cyber-blue/10 flex items-center justify-center">
                <Key className="text-cyber-blue" size={20} />
              </div>
              <h3 className="text-white text-xl font-medium">Password Strength Checker</h3>
            </div>

            <div className="relative mb-4">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a password to test..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder:text-white/40 focus:border-cyber-blue/50 focus:outline-none transition-colors"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              >
                {showPassword ? <Eye size={20} /> : <Lock size={20} />}
              </button>
            </div>

            {password && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/70">Strength</span>
                  <span className={`text-sm font-medium ${passwordStrength.color}`}>
                    {passwordStrength.level}
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${passwordStrength.bg} transition-all duration-300`}
                    style={{ width: `${passwordStrength.percent}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {password.length >= 12 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-cyber-green/20 text-cyber-green">12+ characters</span>
                  )}
                  {/[A-Z]/.test(password) && (
                    <span className="text-xs px-2 py-1 rounded-full bg-cyber-blue/20 text-cyber-blue">Uppercase</span>
                  )}
                  {/[0-9]/.test(password) && (
                    <span className="text-xs px-2 py-1 rounded-full bg-cyber-cyan/20 text-cyber-cyan">Numbers</span>
                  )}
                  {/[!@#$%^&*(),.?":{}|<>]/.test(password) && (
                    <span className="text-xs px-2 py-1 rounded-full bg-cyber-green/20 text-cyber-green">Special chars</span>
                  )}
                </div>
              </div>
            )}

            <p className="text-white/40 text-xs mt-4 flex items-start gap-2">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
              This tool runs locally in your browser. Your passwords are never stored or transmitted.
            </p>
          </motion.div>

          {/* Phishing Link Awareness */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <Link className="text-red-400" size={20} />
              </div>
              <h3 className="text-white text-xl font-medium">Phishing Warning Signs</h3>
            </div>

            <div className="space-y-3">
              {phishingIndicators.slice(0, 5).map((indicator, index) => (
                <div key={index} className="flex items-start gap-3 text-sm">
                  <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={16} />
                  <span className="text-white/70">{indicator}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-white/60 text-sm mb-2">Remember:</p>
              <p className="text-white/80 text-sm">
                Legitimate companies will never ask for passwords, PINs, or full SSN via email or phone.
              </p>
            </div>
          </motion.div>

          {/* Security Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-cyber-green/10 flex items-center justify-center">
                <CheckCircle className="text-cyber-green" size={20} />
              </div>
              <h3 className="text-white text-xl font-medium">Security Checklist</h3>
            </div>

            <div className="space-y-3">
              {securityChecklist.map((category, index) => (
                <div key={index} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <button
                    onClick={() => setExpandedChecklist(expandedChecklist === index ? -1 : index)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <span className="text-white/80 font-medium text-sm">{category.category}</span>
                    {expandedChecklist === index ?
                      <ChevronUp size={16} className="text-white/40" /> :
                      <ChevronDown size={16} className="text-white/40" />
                    }
                  </button>
                  {expandedChecklist === index && (
                    <div className="mt-3 space-y-2">
                      {category.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-4 h-4 rounded border border-white/20 flex items-center justify-center">
                            <CheckCircle className="text-cyber-green" size={10} />
                          </div>
                          <span className="text-white/60">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cyber Terms Glossary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-cyber-cyan/10 flex items-center justify-center">
                <Book className="text-cyber-cyan" size={20} />
              </div>
              <h3 className="text-white text-xl font-medium">Cyber Terms Glossary</h3>
            </div>

            <div className="space-y-2">
              {cyberTerms.slice(0, 5).map((term, index) => (
                <div key={index} className="border-b border-white/10 pb-2 last:border-0 last:pb-0">
                  <button
                    onClick={() => setExpandedGlossary(expandedGlossary === index ? null : index)}
                    className="w-full flex items-center justify-between text-left py-1"
                  >
                    <span className="text-cyber-cyan font-medium text-sm">{term.term}</span>
                    {expandedGlossary === index ?
                      <ChevronUp size={14} className="text-white/40" /> :
                      <ChevronDown size={14} className="text-white/40" />
                    }
                  </button>
                  {expandedGlossary === index && (
                    <p className="text-white/60 text-sm mt-1 pl-0">{term.definition}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
