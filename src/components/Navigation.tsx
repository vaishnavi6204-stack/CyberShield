import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield, LogOut, User, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const publicLinks = [
  { name: 'Home', href: '/' },
  { name: 'Learn', href: '/learn' },
];

const protectedLinks = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Profile', href: '/profile' },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
      isScrolled ? 'nav-glass scrolled' : 'bg-transparent'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-80"
          >
            <div className="relative">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-gradient-to-br from-cyber-blue/20 to-cyber-green/10 flex items-center justify-center border border-cyber-blue/20">
                <Shield className="text-cyber-cyan" size={16} />
              </div>
              <div className="absolute inset-0 rounded-lg bg-cyber-blue/20 blur-md opacity-50" />
            </div>
            <span className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.3em] md:tracking-[0.35em] font-light text-white/90">
              CyberShield
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {publicLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="relative text-white/70 uppercase tracking-[0.2em] text-[10px] font-light hover:text-white transition-colors duration-300 animated-border pb-1"
              >
                {link.name}
              </Link>
            ))}

            {user && protectedLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="relative text-white/70 uppercase tracking-[0.2em] text-[10px] font-light hover:text-white transition-colors duration-300 animated-border pb-1"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex md:items-center md:gap-3">
            {loading ? (
              <div className="w-20 flex justify-center">
                <Loader2 className="animate-spin text-white/40" size={18} />
              </div>
            ) : user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/70 text-xs hover:bg-white/[0.06] transition-all"
                >
                  <User size={14} />
                  <span className="hidden lg:inline">{user.email?.split('@')[0]}</span>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/70 text-xs hover:bg-red-400/10 hover:border-red-400/20 hover:text-red-400 transition-all"
                >
                  <LogOut size={14} />
                  <span className="hidden lg:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/auth/signin"
                  className="text-white/70 uppercase tracking-wider text-xs font-light hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/auth/signup"
                  className="liquid-glass rounded-full px-5 py-2 text-white/90 text-xs uppercase tracking-wider font-light flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2 relative z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden z-40"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="fixed top-16 left-3 right-3 z-40 md:hidden mobile-menu-glass rounded-2xl py-6"
            >
              <div className="flex flex-col items-center gap-4">
                {publicLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.04 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-white/80 uppercase tracking-[0.2em] text-sm font-light hover:text-cyber-cyan transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                {user && protectedLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.04 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-white/80 uppercase tracking-[0.2em] text-sm font-light hover:text-cyber-cyan transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="pt-4 border-t border-white/10 w-full max-w-xs space-y-3"
                >
                  {loading ? (
                    <div className="flex justify-center py-2">
                      <Loader2 className="animate-spin text-white/40" size={18} />
                    </div>
                  ) : user ? (
                    <>
                      <div className="text-center text-white/50 text-xs">{user.email}</div>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-400/10 text-red-400 text-xs uppercase tracking-wider"
                      >
                        <LogOut size={14} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/auth/signin"
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full block py-2.5 rounded-lg text-white/70 text-sm text-center hover:bg-white/[0.04]"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/auth/signup"
                        onClick={() => setIsMenuOpen(false)}
                        className="liquid-glass w-full rounded-full py-2.5 text-white/90 text-sm flex items-center justify-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                        Get Started
                      </Link>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
