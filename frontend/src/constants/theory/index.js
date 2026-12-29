import { GRADE_6_THEORY } from "./grade6Theory";
import { GRADE_7_THEORY } from "./grade7Theory";
import { GRADE_8_THEORY } from "./grade8Theory";
import { GRADE_9_THEORY } from "./grade9Theory";

const ALL_LESSON_CONTENT = {
  ...GRADE_6_THEORY,
  ...GRADE_7_THEORY,
  ...GRADE_8_THEORY,
  ...GRADE_9_THEORY,
};

/**
 * Trả về dữ liệu lý thuyết thật (Tab 1) theo mã bài học cho toàn bộ 50 bài Lớp 6–9.
 */
export function getLessonContentById(experimentId) {
  if (!experimentId) return null;
  return ALL_LESSON_CONTENT[experimentId] || null;
}
