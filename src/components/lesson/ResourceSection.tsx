import { motion } from 'framer-motion';
import { ExternalLink, BookOpen, Video, FileText, Globe } from 'lucide-react';

interface Resource {
  title: string;
  url?: string;
  type: 'documentation' | 'video' | 'article' | 'platform';
  description?: string;
}

interface ResourceSectionProps {
  resources: Resource[];
}

export default function ResourceSection({ resources }: ResourceSectionProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'documentation': return FileText;
      case 'video': return Video;
      case 'article': return BookOpen;
      default: return Globe;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'documentation': return 'bg-cyber-blue/20 text-cyber-blue';
      case 'video': return 'bg-red-400/20 text-red-400';
      case 'article': return 'bg-cyber-green/20 text-cyber-green';
      default: return 'bg-cyber-cyan/20 text-cyber-cyan';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1.0 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="w-8 h-8 rounded-lg bg-cyber-cyan/20 flex items-center justify-center">
          <BookOpen className="text-cyber-cyan" size={16} />
        </div>
        <h2 className="text-white text-base sm:text-lg font-medium">Additional Resources</h2>
      </div>

      <div className="space-y-2.5 sm:space-y-3">
        {resources.map((resource, index) => {
          const Icon = getIcon(resource.type);
          const colors = getIconColor(resource.type);
          return (
            <motion.a
              key={index}
              href={resource.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + index * 0.05 }}
              className="flex items-center gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 hover:border-cyber-blue/30 hover:bg-cyber-blue/5 transition-all group"
            >
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colors}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-xs sm:text-sm font-medium group-hover:text-cyber-cyan transition-colors flex items-center gap-1.5">
                  {resource.title}
                  <ExternalLink size={10} className="opacity-50" />
                </h3>
                {resource.description && (
                  <p className="text-white/50 text-[10px] sm:text-xs mt-0.5">{resource.description}</p>
                )}
              </div>
            </motion.a>
          );
        })}
      </div>
    </motion.div>
  );
}
