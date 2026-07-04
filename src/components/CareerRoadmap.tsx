import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Network,
  Terminal,
  Globe,
  Wrench,
  FolderKanban,
  Briefcase,
  Award,
  ArrowRight,
} from 'lucide-react';

const roadmapSteps = [
  {
    icon: GraduationCap,
    title: 'Beginner',
    description: 'Learn cybersecurity fundamentals and basic concepts',
    duration: '1-2 months',
    skills: ['Security basics', 'Threat awareness', 'Online safety'],
  },
  {
    icon: Network,
    title: 'Networking',
    description: 'Understand how networks operate and communicate',
    duration: '2-3 months',
    skills: ['TCP/IP', 'Network protocols', 'Network security'],
  },
  {
    icon: Terminal,
    title: 'Linux',
    description: 'Master the command line and Linux administration',
    duration: '2-3 months',
    skills: ['Shell scripting', 'System admin', 'User permissions'],
  },
  {
    icon: Globe,
    title: 'Web Security',
    description: 'Learn web vulnerabilities and secure coding practices',
    duration: '2-3 months',
    skills: ['OWASP Top 10', 'XSS/SQLi', 'Secure development'],
  },
  {
    icon: Wrench,
    title: 'Security Tools',
    description: 'Master penetration testing and security tools',
    duration: '3-4 months',
    skills: ['Nmap', 'Burp Suite', 'Metasploit'],
  },
  {
    icon: FolderKanban,
    title: 'Projects',
    description: 'Build practical security projects and labs',
    duration: '3-4 months',
    skills: ['CTF challenges', 'Home lab', 'Bug bounties'],
  },
  {
    icon: Briefcase,
    title: 'Internship',
    description: 'Gain real-world experience in cybersecurity roles',
    duration: '3-6 months',
    skills: ['SOC analyst', 'Security operations', 'Incident response'],
  },
  {
    icon: Award,
    title: 'Certifications',
    description: 'Earn industry-recognized credentials',
    duration: 'Ongoing',
    skills: ['CompTIA Security+', 'CEH', 'CISSP'],
  },
];

export default function CareerRoadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="roadmap" className="relative py-20 sm:py-28 md:py-32 bg-cyber-dark overflow-hidden">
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
            Career Roadmap
          </h2>
          <p className="text-white/70 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Your step-by-step journey from beginner to cybersecurity professional.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line (hidden on mobile) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 roadmap-line" />

          {/* Steps */}
          <div className="space-y-6 md:space-y-8 lg:space-y-0">
            {roadmapSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-8 ${
                  index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div
                  className={`lg:col-span-1 ${
                    index % 2 === 0 ? 'lg:pr-12' : 'lg:col-start-2 lg:pl-12'
                  }`}
                >
                  <div className="glass-card rounded-2xl p-6 md:p-8 ml-6 lg:ml-0 group">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-green/10 flex items-center justify-center text-cyber-cyan module-icon">
                          <step.icon size={24} strokeWidth={1.5} />
                        </div>
                        {/* Step Number */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-cyber-blue text-xs font-medium text-black flex items-center justify-center">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white text-lg md:text-xl font-medium mb-1 group-hover:text-cyber-cyan transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-white/60 font-light text-sm leading-relaxed mb-4">
                          {step.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {step.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/70 border border-white/10"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        <span className="text-cyber-cyan/80 text-xs font-light">
                          {step.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
            <h3 className="text-white text-xl md:text-2xl font-medium mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-white/60 font-light text-sm md:text-base mb-6">
              Begin your cybersecurity education today with our structured learning modules.
            </p>
            <Link
              to="/learn"
              className="liquid-glass rounded-full px-8 py-3 text-white/90 uppercase tracking-wider text-sm font-light inline-flex items-center gap-2"
            >
              Start Learning
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
