import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, GraduationCap, Award, Edit2, Check, X } from 'lucide-react';
import type { StudentProfile } from '../../contexts/ProfileContext';

interface ProfileHeaderProps {
  profile: StudentProfile;
  onUpdate: (updates: Partial<StudentProfile>) => void;
}

export default function ProfileHeader({ profile, onUpdate }: ProfileHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: profile.name,
    role: profile.role,
    location: profile.location,
    learningPath: profile.learningPath,
  });

  const handleSave = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: profile.name,
      role: profile.role,
      location: profile.location,
      learningPath: profile.learningPath,
    });
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-cyber-blue to-cyber-green p-0.5">
            <div className="w-full h-full rounded-full bg-cyber-dark flex items-center justify-center">
              <span className="text-xl sm:text-2xl md:text-3xl font-garamond text-white">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rounded-full bg-cyber-green flex items-center justify-center border-2 border-cyber-dark">
            <Award className="text-white" size={10} />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
          {/* Edit Button */}
          <div className="flex items-center justify-center sm:justify-end gap-2 mb-2 sm:mb-0 sm:absolute sm:top-4 sm:right-4">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <Edit2 size={14} />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="p-2 rounded-lg bg-cyber-green/20 border border-cyber-green/30 text-cyber-green hover:bg-cyber-green/30 transition-all"
                >
                  <Check size={14} />
                </button>
                <button
                  onClick={handleCancel}
                  className="p-2 rounded-lg bg-red-400/20 border border-red-400/30 text-red-400 hover:bg-red-400/30 transition-all"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-white/50 text-xs mb-1">Name</label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full sm:w-auto min-w-[200px] px-3 py-2 rounded-lg bg-white/5 border border-white/20 text-white text-sm sm:text-base focus:border-cyber-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white/50 text-xs mb-1">Role</label>
                <input
                  type="text"
                  value={editData.role}
                  onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                  className="w-full sm:w-auto min-w-[200px] px-3 py-2 rounded-lg bg-white/5 border border-white/20 text-white text-sm sm:text-base focus:border-cyber-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white/50 text-xs mb-1">Location</label>
                <input
                  type="text"
                  value={editData.location}
                  onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                  className="w-full sm:w-auto min-w-[200px] px-3 py-2 rounded-lg bg-white/5 border border-white/20 text-white text-sm sm:text-base focus:border-cyber-blue focus:outline-none"
                />
              </div>
              <div className="relative z-10">
                <label className="block text-white/50 text-xs mb-1">Learning Path</label>
                <select
                  value={editData.learningPath}
                  onChange={(e) => setEditData({ ...editData, learningPath: e.target.value })}
                  className="w-full sm:w-auto min-w-[200px] px-3 py-2 rounded-lg bg-cyber-dark border border-white/20 text-white text-sm sm:text-base focus:border-cyber-blue focus:outline-none appearance-none cursor-pointer"
                >
                  <option>Cybersecurity Foundations</option>
                  <option>Network Security Expert</option>
                  <option>Ethical Hacker Path</option>
                  <option>Security Analyst Path</option>
                </select>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mb-1 sm:mb-2">
                {profile.name}
              </h1>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-cyber-cyan text-xs sm:text-sm md:text-base mb-2 sm:mb-3">
                <GraduationCap size={12} className="sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                {profile.role}
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 sm:gap-x-4 gap-y-1.5 sm:gap-y-2 text-[10px] sm:text-xs md:text-sm text-white/60">
                <div className="flex items-center gap-1">
                  <MapPin size={10} className="sm:w-3 sm:h-3" />
                  {profile.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={10} className="sm:w-3 sm:h-3" />
                  Joined {profile.joinedDate}
                </div>
              </div>

              <div className="mt-2 sm:mt-3 md:mt-4 inline-block px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue text-[10px] sm:text-xs md:text-sm">
                Learning Path: {profile.learningPath}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
