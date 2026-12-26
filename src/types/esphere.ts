export type SandboxKey =
  | 'big-o'
  | 'sorting'
  | 'cpu-scheduling'
  | 'normalization'
  | 'tcp-handshake'
  | 'oop-dispatch';

export interface ChapterTimestamp {
  time: string;
  label: string;
}

export interface CuratedVideo {
  title: string;
  youtubeUrl: string;
  videoId: string;
  channel: string;
  duration: string;
  rationale: string;
  chapters: ChapterTimestamp[];
}

export interface CodeSnippet {
  title: string;
  language: string;
  code: string;
}

export interface ComplexityRow {
  operation: string;
  best: string;
  average: string;
  worst: string;
  space: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
}

export type DegreeTrack = 'B.Tech CSE' | 'BCA' | 'MCA';

export interface Topic {
  id: string;
  subjectId: string;
  title: string;
  subtitle: string;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  sandboxKey?: SandboxKey;
  video: CuratedVideo;
  summary: string;
  keyTakeaways: string[];
  detailedNotes?: DetailedNoteSection[];
  codeSnippets: CodeSnippet[];
  complexityTable: ComplexityRow[];
  examCheatSheet: string[];
  commonMistakes: string[];
  flashcards: Flashcard[];
  updatedAt: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  focusAreas: string[];
  degreeTracks?: DegreeTrack[];
}

export interface ExamQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type NoteAccent = 'blue' | 'emerald' | 'teal' | 'violet' | 'amber' | 'rose';

export interface FormulaCard {
  label: string;
  formula: string;
  example: string;
  result?: string;
  note?: string;
  category?: string;
  accent?: NoteAccent;
}

export interface StudyTable {
  caption?: string;
  headers: string[];
  rows: string[][];
  highlightCol?: number;
}

export type StudyDiagramSpec =
  | { kind: 'aeio-venn-grid'; title?: string }
  | {
      kind: 'venn-single';
      type: 'A' | 'E' | 'I' | 'O';
      subject?: string;
      predicate?: string;
      example?: string;
    }
  | {
      kind: 'argument-flow';
      premises: string[];
      conclusion: string;
      title?: string;
    }
  | {
      kind: 'proposition-anatomy';
      quantifier: string;
      subject: string;
      copula: string;
      predicate: string;
      title?: string;
    }
  | { kind: 'square-of-opposition'; title?: string }
  | { kind: 'syllogism-figures'; title?: string }
  | {
      kind: 'concept-tree';
      title?: string;
      root: string;
      branches: {
        label: string;
        subtitle?: string;
        accent?: NoteAccent;
        items: string[];
      }[];
    }
  | {
      kind: 'concentric-hierarchy';
      title?: string;
      subtitle?: string;
      layers: {
        label: string;
        detail: string;
        accent?: NoteAccent;
      }[];
    }
  | {
      kind: 'venn-relations-trio';
      title?: string;
    }
  | {
      kind: 'venn-three-circle';
      title?: string;
      labels?: [string, string, string];
    }
  | {
      kind: 'bar-chart';
      title: string;
      subtitle?: string;
      unit?: string;
      bars: { label: string; value: number; color?: NoteAccent }[];
    };

export interface DetailedNoteSection {
  heading: string;
  content: string;
  formulas?: FormulaCard[];
  keyPoints?: string[];
  tables?: StudyTable[];
  diagrams?: StudyDiagramSpec[];
  accent?: NoteAccent;
}

export interface ExamUnit {
  id: string;
  paperId: string;
  unitNumber: string;
  title: string;
  weightageHint: string;
  syllabusTopics: string[];
  tutorialSummary: string;
  shortNotes: string[];
  detailedNotes: DetailedNoteSection[];
  importantExamNotes: string[];
  video: {
    title: string;
    youtubeUrl: string;
    videoId: string;
    channel: string;
    duration: string;
    rationale: string;
  };
  selfCheck: ExamQuestion[];
}

export interface ExamPaper {
  id: string;
  examId: 'ugc-net' | 'gate-cs';
  name: string;
  code: string;
  description: string;
  units: ExamUnit[];
}

export interface ExamHub {
  id: 'ugc-net' | 'gate-cs';
  name: string;
  fullName: string;
  authority: string;
  description: string;
  patternSummary: string;
  papers: ExamPaper[];
}

export interface PyqPaper {
  id: string;
  examId: 'ugc-net' | 'gate-cs';
  paperLabel: string;
  year: number;
  month: string;
  shift: string;
  title: string;
  uploaderName: string;
  notes: string;
  fileName: string;
  fileExt: 'pdf' | 'md' | 'txt';
  fileSizeBytes: number;
  uploadedAt: string;
}

export interface DailyStudyGoal {
  targetHours: number;
  loggedMinutes: number;
  date: string;
}

export interface ProgressState {
  completedTopics: string[];
  bookmarkedTopics: string[];
  completedUnits: string[];
  bookmarkedUnits: string[];
}

export interface BootstrapData {
  subjects: Subject[];
  topics: Topic[];
  exams: ExamHub[];
  pyqs: PyqPaper[];
  progress: ProgressState;
  dailyGoal: DailyStudyGoal;
}

export interface CuratorAuthStatus {
  mode: 'env' | 'claimed' | 'setup';
  configured: boolean;
}
