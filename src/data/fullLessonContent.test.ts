import { describe, expect, it } from 'vitest';
import { fullLessons, getFullLessonContent } from './fullLessonContent';

describe('getFullLessonContent', () => {
  it('returns the full content for a known lesson id', () => {
    const lesson = getFullLessonContent('cybersecurity-basics');
    expect(lesson).toBeDefined();
    expect(lesson?.id).toBe('cybersecurity-basics');
  });

  it('includes the additional lessons merged into fullLessons', () => {
    expect(getFullLessonContent('password-safety')).toBeDefined();
    expect(getFullLessonContent('phishing-awareness')).toBeDefined();
  });

  it('returns undefined for an unknown lesson id', () => {
    expect(getFullLessonContent('nope')).toBeUndefined();
  });
});

describe('fullLessons content integrity', () => {
  it('keys each lesson by its own id', () => {
    for (const [key, lesson] of Object.entries(fullLessons)) {
      expect(lesson.id).toBe(key);
    }
  });

  it('gives every quiz question a correctAnswer within its options range', () => {
    for (const lesson of Object.values(fullLessons)) {
      for (const question of lesson.quizQuestions) {
        expect(question.options.length).toBeGreaterThan(0);
        expect(question.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswer).toBeLessThan(question.options.length);
      }
    }
  });

  it('uses only allowed difficulty values', () => {
    const allowed = ['Beginner', 'Intermediate', 'Advanced'];
    for (const lesson of Object.values(fullLessons)) {
      expect(allowed).toContain(lesson.difficulty);
    }
  });
});
