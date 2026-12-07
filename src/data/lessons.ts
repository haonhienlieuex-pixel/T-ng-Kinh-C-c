import { Lesson } from '../types/curriculum';
import { TOAN10_LESSONS } from './lessons/toan10';
import { VATLI10_LESSONS } from './lessons/vatli10';
import { HOAHOC10_LESSONS } from './lessons/hoahoc10';
import { NGUVAN10_LESSONS } from './lessons/nguvan10';
import { TIENGANH10_LESSONS } from './lessons/tienganh10';

export const LESSONS: Lesson[] = [
  ...TOAN10_LESSONS,
  ...VATLI10_LESSONS,
  ...HOAHOC10_LESSONS,
  ...NGUVAN10_LESSONS,
  ...TIENGANH10_LESSONS,
];
