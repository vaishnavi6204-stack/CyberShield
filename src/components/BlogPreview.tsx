import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Clock,
  ArrowRight,
  Key,
  Fish,
  Rocket,
  Scale,
} from 'lucide-react';

const blogPosts = [
  {
    icon: Key,
    title: 'How to Create Strong Passwords That Hackers Cannot Crack',
    excerpt: 'Learn the key principles for creating secure, unique passwords for all your accounts. We cover length, complexity, and best practices.',
    readTime: '5 min read',
    category: 'Password Security',
    color: 'cyber-blue',
  },
  {
    icon: Fish,
    title: 'What is Phishing? How to Spot and Avoid Scams',
    excerpt: 'Phishing attacks are evolving. Learn to recognize the latest tactics scammers use and how to protect yourself from fraud.',
    readTime: '7 min read',
    category: 'Threat Awareness',
    color: 'red-400',
  },
  {
    icon: Rocket,
    title: 'Cybersecurity Careers in 2026: Skills and Paths',
    excerpt: 'The cybersecurity job market is booming. Discover the most in-demand roles, certifications, and how to break into the industry.',
    readTime: '10 min read',
    category: 'Career Guide',
    color: 'cyber-green',
  },
  {
    icon: Scale,
    title: 'Ethical Hacking vs Illegal Hacking: Understanding the Line',
    excerpt: 'What makes hacking "ethical"? Learn the legal boundaries, certifications, and responsible disclosure that separate pros from criminals.',
    readTime: '8 min read',
    category: 'Ethics & Law',
    color: 'cyber-cyan',
  },
];

export default function BlogPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="blog" className="relative py-20 sm:py-28 md:py-32 bg-cyber-darker">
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
            Featured Articles
          </h2>
          <p className="text-white/70 font-light max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Stay informed with the latest cybersecurity insights, tips, and industry updates.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Post Header */}
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    post.color === 'cyber-blue' ? 'bg-cyber-blue/10 text-cyber-blue' :
                    post.color === 'red-400' ? 'bg-red-400/10 text-red-400' :
                    post.color === 'cyber-green' ? 'bg-cyber-green/10 text-cyber-green' :
                    'bg-cyber-cyan/10 text-cyber-cyan'
                  }`}>
                    <post.icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="text-xs text-white/40 uppercase tracking-wider">{post.category}</span>
                </div>

                <h3 className="text-white text-lg md:text-xl font-medium mb-3 group-hover:text-cyber-cyan transition-colors duration-300 leading-tight">
                  {post.title}
                </h3>
                <p className="text-white/60 font-light text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-white/40 text-xs font-light flex items-center gap-1.5">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                  <span className="text-cyber-blue text-xs uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                    Read
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
