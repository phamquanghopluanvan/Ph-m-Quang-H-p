import { Chapter, LessonTheory } from '../types/math';
import { LessonPdfEnrichment, PDF_THEORY_SYNC_PART1 } from './pdfTheorySyncPart1';
import { PDF_THEORY_SYNC_PART2 } from './pdfTheorySyncPart2';

export const PDF_THEORY_SYNC_MAP: Record<string, LessonPdfEnrichment> = {
  ...PDF_THEORY_SYNC_PART1,
  ...PDF_THEORY_SYNC_PART2,
};

function mergeLessonWithPdfSync(lesson: LessonTheory): LessonTheory {
  const enrichment = PDF_THEORY_SYNC_MAP[lesson.id];
  if (!enrichment) return lesson;

  const existingNames = new Set(
    lesson.keyFormulas.map((kf) => kf.name.trim().toLowerCase())
  );
  const newExtraFormulas = (enrichment.extraKeyFormulas || []).filter(
    (ef) => !existingNames.has(ef.name.trim().toLowerCase())
  );

  return {
    ...lesson,
    keyFormulas:
      newExtraFormulas.length > 0
        ? [...lesson.keyFormulas, ...newExtraFormulas]
        : lesson.keyFormulas,
    calloutBlocks: enrichment.calloutBlocks ?? lesson.calloutBlocks,
    referenceTables: enrichment.referenceTables ?? lesson.referenceTables,
    methodChecklists: enrichment.methodChecklists ?? lesson.methodChecklists,
  };
}

export function applyPdfTheorySync(chapters: Chapter[]): Chapter[] {
  return chapters.map((chapter) => ({
    ...chapter,
    lessons: chapter.lessons.map(mergeLessonWithPdfSync),
  }));
}
