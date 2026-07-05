import { describe, expect, it } from 'vitest';
import { getLessonById, getNextLesson, lessons, modules } from './moduleData';

describe('modules data integrity', () => {
  it('defines the expected set of modules', () => {
    expect(modules).toHaveLength(8);
    expect(modules.map(m => m.id)).toEqual([
      'basics',
      'network',
      'web',
      'passwords',
      'phishing',
      'malware',
      'ethics',
      'ethical-hacking',
    ]);
  });

  it('gives every module a unique lessonId', () => {
    const lessonIds = modules.map(m => m.lessonId);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
  });
});

describe('getLessonById', () => {
  it('returns the matching lesson', () => {
    const lesson = getLessonById('cybersecurity-basics');
    expect(lesson).toBeDefined();
    expect(lesson?.id).toBe('cybersecurity-basics');
  });

  it('returns undefined for an unknown id', () => {
    expect(getLessonById('does-not-exist')).toBeUndefined();
  });

  it('returns a lesson whose quiz questions have valid correctAnswer indices', () => {
    for (const lesson of Object.values(lessons)) {
      for (const question of lesson.quiz) {
        expect(question.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(question.correctAnswer).toBeLessThan(question.options.length);
      }
    }
  });
});

describe('getNextLesson', () => {
  it('returns the following module for a non-final lesson', () => {
    const next = getNextLesson('cybersecurity-basics');
    expect(next).toEqual({
      id: modules[1].lessonId,
      title: modules[1].title,
    });
  });

  it('returns null for the final lesson', () => {
    const lastLessonId = modules[modules.length - 1].lessonId;
    expect(getNextLesson(lastLessonId)).toBeNull();
  });

  it('returns null for an unknown lesson id', () => {
    expect(getNextLesson('unknown-lesson')).toBeNull();
  });
});
