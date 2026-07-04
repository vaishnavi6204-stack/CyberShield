import { Link } from 'react-router-dom';
import { Shield, Twitter, Linkedin, Github, Youtube, ArrowUp, Heart } from 'lucide-react';

const footerLinks = {
  Learn: [
    { name: 'Getting Started', href: '/learn' },
    { name: 'All Courses', href: '/learn' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Quiz', href: '/#quiz' },
  ],
  Resources: [
    { name: 'Career Roadmap', href: '/#roadmap' },
    { name: 'Security Tools', href: '/#tools' },
    { name: 'Blog', href: '/#blog' },
    { name: 'Newsletter', href: '#' },
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Contact', href: '/#contact' },
    { name: 'Careers', href: '#' },
    { name: 'Partners', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'Disclaimer', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-cyber-darker border-t border-white/10">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="text-cyber-blue" size={24} />
              <span className="text-white uppercase tracking-[0.25em] font-light text-sm">
                CyberShield
              </span>
            </div>
            <p className="text-white/60 font-light text-sm leading-relaxed mb-6 max-w-xs">
              Empowering the next generation of cybersecurity professionals through education and awareness.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-cyber-blue hover:border-cyber-blue/30 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white text-sm font-medium mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-white/60 font-light text-sm hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm font-light text-center sm:text-left">
              2026 CyberShield Academy. All rights reserved. Made with{' '}
              <Heart className="inline w-3 h-3 text-red-400 fill-red-400" /> for a safer internet.
            </p>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-light transition-colors group"
            >
              Back to Top
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors">
                <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
