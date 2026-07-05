import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useLocalStorage, useProgress } from './useProgress';

const STORAGE_KEY = 'cybershield_progress';

describe('useProgress', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('initializes with the default progress when nothing is stored', () => {
    const { result } = renderHook(() => useProgress());

    expect(result.current.progress).toEqual({
      completedLessons: {},
      totalScore: 0,
      quizzesTaken: 0,
    });
  });

  it('hydrates from valid data in localStorage', () => {
    const stored = {
      completedLessons: {
        'lesson-1': { completed: true, quizScore: 4, quizPassed: true },
      },
      totalScore: 4,
      quizzesTaken: 1,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));

    const { result } = renderHook(() => useProgress());

    expect(result.current.progress).toEqual(stored);
  });

  it('falls back to default progress when stored data is invalid JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{not-valid-json');

    const { result } = renderHook(() => useProgress());

    expect(result.current.progress).toEqual({
      completedLessons: {},
      totalScore: 0,
      quizzesTaken: 0,
    });
  });

  it('persists progress changes back to localStorage', () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.markLessonComplete('lesson-1');
    });

    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    expect(persisted.completedLessons['lesson-1'].completed).toBe(true);
  });

  it('markLessonComplete sets completed without clobbering existing quiz data', () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.saveQuizScore('lesson-1', 3, 4);
    });
    act(() => {
      result.current.markLessonComplete('lesson-1');
    });

    const lesson = result.current.progress.completedLessons['lesson-1'];
    expect(lesson.completed).toBe(true);
    expect(lesson.quizScore).toBe(3);
    expect(lesson.quizPassed).toBe(true);
  });

  describe('saveQuizScore', () => {
    it('marks the quiz as passed when the score is at least half (rounded up)', () => {
      const { result } = renderHook(() => useProgress());

      let passed = false;
      act(() => {
        // 5 questions -> need ceil(5/2) = 3 to pass
        passed = result.current.saveQuizScore('lesson-1', 3, 5);
      });

      expect(passed).toBe(true);
      expect(result.current.getLessonProgress('lesson-1').quizPassed).toBe(true);
    });

    it('marks the quiz as failed when the score is below the pass threshold', () => {
      const { result } = renderHook(() => useProgress());

      let passed = true;
      act(() => {
        // 5 questions -> need 3, only got 2
        passed = result.current.saveQuizScore('lesson-1', 2, 5);
      });

      expect(passed).toBe(false);
      expect(result.current.getLessonProgress('lesson-1').quizPassed).toBe(false);
    });

    it('accumulates totalScore and quizzesTaken across attempts', () => {
      const { result } = renderHook(() => useProgress());

      act(() => {
        result.current.saveQuizScore('lesson-1', 3, 4);
      });
      act(() => {
        result.current.saveQuizScore('lesson-2', 2, 4);
      });

      expect(result.current.progress.totalScore).toBe(5);
      expect(result.current.progress.quizzesTaken).toBe(2);
    });
  });

  it('resetProgress clears all progress back to defaults', () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.markLessonComplete('lesson-1');
      result.current.saveQuizScore('lesson-1', 4, 4);
    });
    act(() => {
      result.current.resetProgress();
    });

    expect(result.current.progress).toEqual({
      completedLessons: {},
      totalScore: 0,
      quizzesTaken: 0,
    });
  });

  describe('getLessonProgress', () => {
    it('returns a default progress object for an unknown lesson', () => {
      const { result } = renderHook(() => useProgress());

      expect(result.current.getLessonProgress('missing')).toEqual({
        completed: false,
        quizScore: null,
        quizPassed: false,
      });
    });
  });

  describe('counts and overall progress', () => {
    it('counts completed lessons and passed quizzes independently', () => {
      const { result } = renderHook(() => useProgress());

      act(() => {
        result.current.markLessonComplete('lesson-1');
        result.current.markLessonComplete('lesson-2');
        result.current.saveQuizScore('lesson-1', 4, 4); // passed
        result.current.saveQuizScore('lesson-3', 0, 4); // failed, not completed
      });

      expect(result.current.getCompletedCount()).toBe(2);
      expect(result.current.getQuizzesPassedCount()).toBe(1);
    });

    it('computes overall progress as a rounded percentage of total modules', () => {
      const { result } = renderHook(() => useProgress());

      act(() => {
        result.current.markLessonComplete('lesson-1');
      });

      // 1 of 3 -> 33
      expect(result.current.getOverallProgress(3)).toBe(33);
    });

    it('returns 0 overall progress when nothing is completed', () => {
      const { result } = renderHook(() => useProgress());

      expect(result.current.getOverallProgress(8)).toBe(0);
    });
  });

  describe('isLessonUnlocked', () => {
    const lessonIds = ['a', 'b', 'c'];

    it('always unlocks the first lesson', () => {
      const { result } = renderHook(() => useProgress());

      expect(result.current.isLessonUnlocked('a', lessonIds)).toBe(true);
    });

    it('keeps a later lesson locked until the previous one is completed and its quiz passed', () => {
      const { result } = renderHook(() => useProgress());

      expect(result.current.isLessonUnlocked('b', lessonIds)).toBeFalsy();

      act(() => {
        result.current.markLessonComplete('a');
      });
      // completed but quiz not yet passed
      expect(result.current.isLessonUnlocked('b', lessonIds)).toBeFalsy();

      act(() => {
        result.current.saveQuizScore('a', 4, 4);
      });
      expect(result.current.isLessonUnlocked('b', lessonIds)).toBe(true);
    });
  });
});

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns the initial value when the key is absent', () => {
    const { result } = renderHook(() => useLocalStorage('key', 'default'));

    expect(result.current[0]).toBe('default');
  });

  it('reads and parses an existing value from localStorage', () => {
    localStorage.setItem('key', JSON.stringify({ hello: 'world' }));

    const { result } = renderHook(() =>
      useLocalStorage<{ hello: string }>('key', { hello: '' }),
    );

    expect(result.current[0]).toEqual({ hello: 'world' });
  });

  it('falls back to the initial value when stored JSON is malformed', () => {
    localStorage.setItem('key', 'not-json');

    const { result } = renderHook(() => useLocalStorage('key', 'fallback'));

    expect(result.current[0]).toBe('fallback');
  });

  it('updates state and persists the new value', () => {
    const { result } = renderHook(() => useLocalStorage('key', 0));

    act(() => {
      result.current[1](42);
    });

    expect(result.current[0]).toBe(42);
    expect(JSON.parse(localStorage.getItem('key') ?? 'null')).toBe(42);
  });
});
