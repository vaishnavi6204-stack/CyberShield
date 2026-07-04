import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileStats from '../components/profile/ProfileStats';
import ProgressOverview from '../components/profile/ProgressOverview';
import AchievementBadges from '../components/profile/AchievementBadges';
import SavedLessons from '../components/profile/SavedLessons';
import RecentActivity from '../components/profile/RecentActivity';
import { useProfile } from '../contexts/ProfileContext';
import {
  profileStats,
  moduleProgress,
  achievements,
  recentActivity,
} from '../data/profileData';

export default function ProfilePage() {
  const { profile, savedLessons, updateProfile, removeSavedLesson } = useProfile();

  return (
    <div className="min-h-screen bg-cyber-dark pt-14 sm:pt-16 md:pt-20">
      {/* Header */}
      <div className="bg-cyber-darker border-b border-white/10 sticky top-14 sm:top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2.5 sm:py-3 md:py-4">
          <Link
            to="/"
            className="inline-flex items-center text-white/70 hover:text-white text-[10px] sm:text-xs md:text-sm transition-colors"
          >
            <ArrowLeft size={12} className="mr-1.5 sm:mr-2 sm:w-3.5 sm:h-3.5" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 lg:py-12">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 sm:mb-6 md:mb-8"
        >
          <h1 className="font-garamond text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white mb-1 sm:mb-2">
            Student Profile
          </h1>
          <p className="text-white/60 font-light text-[10px] sm:text-xs md:text-sm">
            View your learning progress, achievements, and activity.
          </p>
        </motion.div>

        {/* Profile Content */}
        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          {/* Profile Header - Editable */}
          <ProfileHeader profile={profile} onUpdate={updateProfile} />

          {/* Stats */}
          <ProfileStats stats={profileStats} />

          {/* Two Column Layout for Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Left Column */}
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              <ProgressOverview modules={moduleProgress} />
              <AchievementBadges achievements={achievements} />
            </div>

            {/* Right Column */}
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              <SavedLessons lessons={savedLessons} onRemove={removeSavedLesson} />
              <RecentActivity activities={recentActivity} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
