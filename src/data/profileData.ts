import {
  Trophy,
  Shield,
  Lock,
  Fish,
  Award,
  Target,
  BookOpen,
  Clock,
  Star,
  Flame,
  FileCheck,
} from 'lucide-react';

// Types
export interface ProfileStats {
  modulesCompleted: number;
  totalModules: number;
  quizAverageScore: number;
  learningStreak: number;
  certificatesEarned: number;
  savedResources: number;
  practiceLabsCompleted: number;
}

export interface ModuleProgress {
  id: string;
  title: string;
  progress: number;
  status: 'not-started' | 'in-progress' | 'completed';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: typeof Trophy;
  earned: boolean;
  earnedDate?: string;
  color: string;
}

export interface SavedLesson {
  id: string;
  title: string;
  module: string;
  savedDate: string;
  progress: number;
}

export interface Certificate {
  id: string;
  title: string;
  issueDate: string;
  expiryDate?: string;
  credentialId: string;
}

export interface ActivityItem {
  id: string;
  type: 'completed' | 'saved' | 'started' | 'earned' | 'quiz';
  title: string;
  description: string;
  timestamp: string;
  icon: typeof Trophy;
}

export interface StudentProfile {
  name: string;
  role: string;
  location: string;
  learningPath: string;
  joinedDate: string;
  avatarUrl?: string;
}

// Dummy Data
export const studentProfile: StudentProfile = {
  name: 'Vaishnavi Pathak',
  role: 'Cybersecurity Beginner',
  location: 'India',
  learningPath: 'Cybersecurity Foundations',
  joinedDate: 'July 2026',
};

export const profileStats: ProfileStats = {
  modulesCompleted: 3,
  totalModules: 8,
  quizAverageScore: 85,
  learningStreak: 7,
  certificatesEarned: 2,
  savedResources: 4,
  practiceLabsCompleted: 5,
};

export const moduleProgress: ModuleProgress[] = [
  { id: '1', title: 'Cybersecurity Basics', progress: 100, status: 'completed' },
  { id: '2', title: 'Network Security', progress: 45, status: 'in-progress' },
  { id: '3', title: 'Web Security', progress: 0, status: 'not-started' },
  { id: '4', title: 'Phishing Awareness', progress: 100, status: 'completed' },
  { id: '5', title: 'Password Security', progress: 100, status: 'completed' },
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Module Completed',
    description: 'Completed your first learning module',
    icon: Trophy,
    earned: true,
    earnedDate: 'July 5, 2026',
    color: 'cyber-blue',
  },
  {
    id: '2',
    title: 'Phishing Awareness Starter',
    description: 'Mastered the fundamentals of phishing detection',
    icon: Fish,
    earned: true,
    earnedDate: 'July 8, 2026',
    color: 'red-400',
  },
  {
    id: '3',
    title: 'Password Safety Learner',
    description: 'Learned password best practices and MFA',
    icon: Lock,
    earned: true,
    earnedDate: 'July 10, 2026',
    color: 'yellow-400',
  },
  {
    id: '4',
    title: 'Quiz Challenger',
    description: 'Score 90%+ on 3 quizzes',
    icon: Target,
    earned: false,
    color: 'cyber-green',
  },
  {
    id: '5',
    title: 'Cyber Ethics Badge',
    description: 'Completed the Cyber Laws & Ethics module',
    icon: Shield,
    earned: false,
    color: 'purple-400',
  },
];

export const savedLessons: SavedLesson[] = [
  {
    id: '1',
    title: 'What is Cybersecurity?',
    module: 'Cybersecurity Basics',
    savedDate: 'July 3, 2026',
    progress: 100,
  },
  {
    id: '2',
    title: 'Password Security Basics',
    module: 'Password Safety',
    savedDate: 'July 6, 2026',
    progress: 100,
  },
  {
    id: '3',
    title: 'How to Spot Phishing Emails',
    module: 'Phishing Awareness',
    savedDate: 'July 8, 2026',
    progress: 100,
  },
  {
    id: '4',
    title: 'Network Safety Fundamentals',
    module: 'Network Security',
    savedDate: 'July 10, 2026',
    progress: 45,
  },
];

export const certificates: Certificate[] = [
  {
    id: '1',
    title: 'Cybersecurity Foundations Certificate',
    issueDate: 'July 10, 2026',
    credentialId: 'CSF-2026-001',
  },
  {
    id: '2',
    title: 'Phishing Awareness Certificate',
    issueDate: 'July 8, 2026',
    credentialId: 'PHA-2026-042',
  },
];

export const recentActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'completed',
    title: 'Completed Password Security quiz',
    description: 'Scored 92% on the Password Security quiz',
    timestamp: '2 hours ago',
    icon: FileCheck,
  },
  {
    id: '2',
    type: 'saved',
    title: 'Saved Phishing Detection Guide',
    description: 'Added to your saved resources',
    timestamp: '5 hours ago',
    icon: BookOpen,
  },
  {
    id: '3',
    type: 'started',
    title: 'Started Network Security module',
    description: 'Now learning about network protocols and firewalls',
    timestamp: 'Yesterday',
    icon: Star,
  },
  {
    id: '4',
    type: 'earned',
    title: 'Earned Password Safety Learner badge',
    description: 'Mastered password best practices',
    timestamp: '2 days ago',
    icon: Award,
  },
  {
    id: '5',
    type: 'quiz',
    title: 'Scored 88% on Phishing quiz',
    description: 'Great improvement in threat detection',
    timestamp: '3 days ago',
    icon: Target,
  },
];
