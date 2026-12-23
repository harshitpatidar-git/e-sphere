import type { DetailedNoteSection, ExamQuestion, ExamUnit } from '../types/esphere';

export interface ParsedLesson {
  id: string;
  lessonNumber: number;
  label: string;
  subtitle: string;
  notes: DetailedNoteSection[];
  questions: ExamQuestion[];
  formulaCount: number;
}

const HEADING_LESSON_RE = /^Lesson\s+(\d+)(?:\.\d+)?(?:\s*[:—–-]\s*|\s+)(.*)$/i;
const QUESTION_LESSON_RE = /^\[Lesson\s+(\d+)\b[^\]]*\]\s*(.*)$/i;

function buildSubtitle(rawTitle: string): string {
  const cleaned = rawTitle
    .replace(/^\s*[:—–-]\s*/, '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!cleaned) return 'Core Concepts & Practice';
  const parts = cleaned.split(/\s*[&;,]\s*/).filter(Boolean);
  const firstTwo = parts.slice(0, 2).join(' & ');
  return firstTwo.length > 46 ? `${firstTwo.slice(0, 44).trim()}…` : firstTwo;
}

/**
 * Automatically groups an ExamUnit's detailed notes and MCQ questions into
 * ordered Lesson buckets (Lesson 1, Lesson 2, ...) so learners can open each
 * unit in the sidebar and jump directly into a focused Lesson view containing
 * its video, formatted notes, and practice quiz together.
 */
export function parseUnitLessons(unit: ExamUnit): {
  lessons: ParsedLesson[];
  overviewNotes: DetailedNoteSection[];
  untaggedQuestions: ExamQuestion[];
} {
  const lessonMap = new Map<
    number,
    { notes: DetailedNoteSection[]; questions: ExamQuestion[]; firstTitle: string }
  >();
  const overviewNotes: DetailedNoteSection[] = [];
  const untaggedQuestions: ExamQuestion[] = [];

  for (const section of unit.detailedNotes ?? []) {
    const match = section.heading.trim().match(HEADING_LESSON_RE);
    if (match) {
      const num = Number(match[1]);
      const restTitle = match[2] ?? '';
      if (!lessonMap.has(num)) {
        lessonMap.set(num, { notes: [], questions: [], firstTitle: restTitle });
      }
      const bucket = lessonMap.get(num)!;
      if (!bucket.firstTitle && restTitle) bucket.firstTitle = restTitle;
      bucket.notes.push(section);
    } else {
      overviewNotes.push(section);
    }
  }

  for (const q of unit.selfCheck ?? []) {
    const match = q.prompt.trim().match(QUESTION_LESSON_RE);
    if (match) {
      const num = Number(match[1]);
      if (!lessonMap.has(num)) {
        lessonMap.set(num, { notes: [], questions: [], firstTitle: '' });
      }
      lessonMap.get(num)!.questions.push(q);
    } else {
      untaggedQuestions.push(q);
    }
  }

  const lessons: ParsedLesson[] = Array.from(lessonMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([num, data]) => {
      const formulaCount = data.notes.reduce(
        (sum, s) => sum + (s.formulas?.length ?? 0),
        0
      );
      return {
        id: `${unit.id}__lesson-${num}`,
        lessonNumber: num,
        label: `Lesson ${num}`,
        subtitle: buildSubtitle(data.firstTitle),
        notes: data.notes,
        questions: data.questions,
        formulaCount,
      };
    });

  return { lessons, overviewNotes, untaggedQuestions };
}

/**
 * Removes redundant "[Lesson N]" prefix when displaying a question inside
 * its dedicated lesson view so prompts read naturally.
 */
export function stripLessonPrefix(prompt: string): string {
  return prompt.replace(QUESTION_LESSON_RE, '$2').trim() || prompt;
}
