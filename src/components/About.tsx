import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, AlertTriangle, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Digital Protection',
    description: 'Learn to protect yourself and others from cyber threats with foundational security knowledge.',
    stat: '100%',
    statLabel: 'Practical',
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'Understand how your personal data is collected, stored, and how to keep it private.',
    stat: '24/7',
    statLabel: 'Security',
  },
  {
    icon: Eye,
    title: 'Threat Awareness',
    description: 'Recognize common threats like phishing, malware, and social engineering attacks.',
    stat: '50+',
    statLabel: 'Examples',
  },
  {
    icon: AlertTriangle,
    title: 'Risk Management',
    description: 'Develop skills to identify vulnerabilities and respond to security incidents.',
    stat: 'Pro',
    statLabel: 'Level',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 sm:py-32 md:py-40 bg-cyber-dark overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/[0.03] rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-green/[0.03] rounded-full blur-[100px]" />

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
            <div className="w-1 h-1 rounded-full bg-cyber-cyan" />
            <span className="text-[10px] text-white/50 uppercase tracking-[0.2em]">Foundation</span>
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-6 tracking-tight">
            What is Cybersecurity?
          </h2>
          <p className="text-white/50 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
            Cybersecurity is the practice of protecting systems, networks, and data from unauthorized access, attacks, or damage. Understanding security basics is essential for everyone.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-16 sm:mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.08 }}
              className="glass-card rounded-2xl p-6 sm:p-7 text-center group"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-cyber-blue/10 to-cyber-green/5 mb-4 sm:mb-5 border border-white/5 module-icon">
                <feature.icon className="text-cyber-cyan" size={22} strokeWidth={1.5} />
              </div>

              {/* Stat */}
              <div className="mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl font-display gradient-text">{feature.stat}</span>
                <span className="text-[10px] sm:text-xs text-white/40 ml-1.5">{feature.statLabel}</span>
              </div>

              <h3 className="text-white text-base sm:text-lg font-medium mb-2 sm:mb-3 group-hover:text-cyber-cyan transition-colors">
                {feature.title}
              </h3>
              <p className="text-white/50 font-light text-xs sm:text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Why It Matters - Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="glass-card rounded-3xl p-8 sm:p-10 md:p-12 max-w-3xl mx-auto relative overflow-hidden">
            {/* Subtle Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/5 via-transparent to-cyber-green/5 pointer-events-none" />

            <div className="relative">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyber-blue/10 mb-6">
                <AlertTriangle className="text-cyber-blue" size={24} />
              </div>

              <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-display mb-3 sm:mb-4">
                Why Cybersecurity Matters
              </h3>
              <p className="text-white/50 font-light text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
                Every day, millions of cyber attacks target individuals and organizations. From identity theft to ransomware, the threats are real and growing. Learning fundamentals helps you protect yourself and your loved ones.
              </p>

              <Link
                to="/learn"
                className="liquid-glass rounded-full px-8 sm:px-10 py-3 sm:py-3.5 text-white/90 uppercase tracking-wider text-xs sm:text-sm font-light inline-flex items-center gap-2 group"
              >
                Start Learning Now
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
