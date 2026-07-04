import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';
import StaggeredFade from './StaggeredFade';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center"
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect fill='%23010101'/%3E%3C/svg%3E"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
          type="video/mp4"
        />
      </video>

      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 video-overlay" />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(0, 212, 255, 0.5) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0, 212, 255, 0.5) 1px, transparent 1px)`,
        backgroundSize: '100px 100px'
      }} />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-5 sm:px-8 pt-20 sm:pt-24 md:pt-32">
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8 inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-green" />
          <span className="text-white/60 text-[10px] sm:text-xs uppercase tracking-[0.2em] font-light">
            Learn Cybersecurity
          </span>
        </motion.div>

        {/* Main Heading */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-normal leading-[0.95] tracking-ultra-tight mb-6 sm:mb-8">
          <StaggeredFade text="SECURE THE" className="text-white" />
          <StaggeredFade text="DIGITAL REALM" isGradient />
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-white/50 font-light leading-relaxed max-w-lg mb-10 sm:mb-12 text-sm sm:text-base md:text-lg"
        >
          Master cybersecurity fundamentals, identify threats, and build ethical skills for a safer digital future.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5"
        >
          <Link
            to="/learn"
            className="group liquid-glass rounded-full px-8 sm:px-10 py-3.5 sm:py-4 text-white uppercase tracking-[0.2em] text-xs sm:text-sm font-light flex items-center justify-center gap-2.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
            Start Learning
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/dashboard"
            className="group rounded-full px-8 sm:px-10 py-3.5 sm:py-4 bg-white/[0.03] border border-white/[0.08] text-white/60 uppercase tracking-[0.2em] text-xs sm:text-sm font-light hover:bg-white/[0.06] hover:text-white/80 hover:border-white/15 transition-all flex items-center justify-center gap-2"
          >
            <Shield size={14} className="opacity-50" />
            My Dashboard
          </Link>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="mt-16 sm:mt-20 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-display gradient-text mb-0.5">8+</div>
            <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">Modules</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-display gradient-text mb-0.5">100%</div>
            <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">Free</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-display gradient-text mb-0.5">Cert</div>
            <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">Certificate</div>
          </div>
        </motion.div>
      </div>

      {/* Premium Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 sm:w-6 sm:h-10 border border-white/15 rounded-full flex items-start justify-center pt-1.5 sm:pt-2"
        >
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-0.5 h-1.5 bg-cyber-cyan/80 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
