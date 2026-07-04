import { useState, useEffect } from 'react';

export interface SavedLesson {
  id: string;
  title: string;
  module: string;
  savedDate: string;
  progress: number;
}

export interface StudentProfile {
  name: string;
  role: string;
  location: string;
  learningPath: string;
  joinedDate: string;
}

interface ProfileContextType {
  profile: StudentProfile;
  savedLessons: SavedLesson[];
  updateProfile: (profile: Partial<StudentProfile>) => void;
  addSavedLesson: (lesson: SavedLesson) => void;
  removeSavedLesson: (lessonId: string) => void;
  isLessonSaved: (lessonId: string) => boolean;
}

const defaultProfile: StudentProfile = {
  name: 'Vaishnavi Pathak',
  role: 'Cybersecurity Beginner',
  location: 'India',
  learningPath: 'Cybersecurity Foundations',
  joinedDate: 'July 2026',
};

const defaultSavedLessons: SavedLesson[] = [
  {
    id: 'cybersecurity-basics',
    title: 'What is Cybersecurity?',
    module: 'Cybersecurity Basics',
    savedDate: 'July 3, 2026',
    progress: 100,
  },
  {
    id: 'password-safety',
    title: 'Password Security Basics',
    module: 'Password Safety',
    savedDate: 'July 6, 2026',
    progress: 100,
  },
  {
    id: 'phishing-awareness',
    title: 'How to Spot Phishing Emails',
    module: 'Phishing Awareness',
    savedDate: 'July 8, 2026',
    progress: 100,
  },
  {
    id: 'network-security',
    title: 'Network Safety Fundamentals',
    module: 'Network Security',
    savedDate: 'July 10, 2026',
    progress: 45,
  },
];

const STORAGE_KEY_PROFILE = 'cybershield_profile';
const STORAGE_KEY_SAVED = 'cybershield_saved_lessons';

export function useProfile() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return defaultProfile;
        }
      }
    }
    return defaultProfile;
  });

  const [savedLessons, setSavedLessons] = useState<SavedLesson[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY_SAVED);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return defaultSavedLessons;
        }
      }
    }
    return defaultSavedLessons;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedLessons));
  }, [savedLessons]);

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const addSavedLesson = (lesson: SavedLesson) => {
    setSavedLessons((prev) => {
      if (prev.find((l) => l.id === lesson.id)) {
        return prev;
      }
      return [...prev, lesson];
    });
  };

  const removeSavedLesson = (lessonId: string) => {
    setSavedLessons((prev) => prev.filter((l) => l.id !== lessonId));
  };

  const isLessonSaved = (lessonId: string) => {
    return savedLessons.some((l) => l.id === lessonId);
  };

  return {
    profile,
    savedLessons,
    updateProfile,
    addSavedLesson,
    removeSavedLesson,
    isLessonSaved,
  };
}
