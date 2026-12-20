import type { Lesson, SceneId } from '../types/course';
import { CHAPTER_1_LESSONS } from './ch1';
import { CHAPTER_2_LESSONS } from './ch2';
import { CHAPTER_3_LESSONS } from './ch3';
import { CHAPTER_4_LESSONS } from './ch4';
import { CHAPTER_5_LESSONS } from './ch5';

export const LESSONS: Lesson[] = [
  ...CHAPTER_1_LESSONS,
  ...CHAPTER_2_LESSONS,
  ...CHAPTER_3_LESSONS,
  ...CHAPTER_4_LESSONS,
  ...CHAPTER_5_LESSONS,
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === (slug as SceneId));
}

export function getLessonsByChapter(chapterId: number): Lesson[] {
  return LESSONS.filter((lesson) => lesson.chapterId === chapterId);
}
