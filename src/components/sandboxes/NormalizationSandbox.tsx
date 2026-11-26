import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, Check } from 'lucide-react';

interface NormTable {
  name: string;
  pk: string[];
  fk?: string[];
  columns: string[];
  rows: string[][];
}

interface NormStage {
  id: 'UNF' | '1NF' | '2NF' | '3NF' | 'BCNF';
  title: string;
  rule: string;
  resolvedIssues: string[];
  remainingIssues: string[];
  functionalDeps: string[];
  tables: NormTable[];
  sqlDdl: string;
}

const STAGES: NormStage[] = [
  {
    id: 'UNF',
    title: 'Unnormalized Form (Raw Spreadsheet)',
    rule: 'Repeating course lists packed into a single multi-valued column.',
    resolvedIssues: [],
    remainingIssues: [
      'Non-atomic multi-valued cells (Courses cannot be indexed or joined cleanly).',
      'Update anomaly: renaming a department building forces edits in every student row.',
      'Insertion anomaly: cannot register a new course before a student enrolls.',
    ],
    functionalDeps: ['StudentID -> StudentName', 'CourseID -> CourseTitle, DeptName, DeptHead'],
    tables: [
      {
        name: 'Student_Enrollment_Raw',
        pk: ['StudentID'],
        columns: ['StudentID', 'StudentName', 'Courses_Taken', 'DeptName', 'DeptHead'],
        rows: [
          ['S101', 'Aarav', 'CS201, CS302', 'Computer Sci', 'Dr. Rao'],
          ['S102', 'Meera', 'CS302', 'Computer Sci', 'Dr. Rao'],
          ['S103', 'Kabir', 'CS201, CS303', 'Computer Sci', 'Dr. Rao'],
        ],
      },
    ],
    sqlDdl: `-- Raw flat schema (violates 1NF due to comma-separated course_codes)
CREATE TABLE student_enrollment_raw (
  student_id VARCHAR(10),
  student_name VARCHAR(80),
  courses_taken TEXT,
  dept_name VARCHAR(60),
  dept_head VARCHAR(80)
);`,
  },
  {
    id: '1NF',
    title: 'First Normal Form (1NF — Atomic Values)',
    rule: 'Every attribute holds atomic scalar values; composite key (StudentID, CourseID) uniquely identifies rows.',
    resolvedIssues: ['Eliminated repeating multi-valued course groups; every cell is scalar.'],
    remainingIssues: [
      'Partial dependency: StudentName depends only on StudentID (part of composite PK).',
      'Partial dependency: CourseTitle, DeptName, DeptHead depend only on CourseID.',
    ],
    functionalDeps: [
      '(StudentID, CourseID) -> Grade',
      'StudentID -> StudentName [Partial FD]',
      'CourseID -> CourseTitle, DeptName, DeptHead [Partial FD]',
    ],
    tables: [
      {
        name: 'Enrollment_1NF',
        pk: ['StudentID', 'CourseID'],
        columns: ['StudentID', 'CourseID', 'StudentName', 'CourseTitle', 'DeptName', 'DeptHead', 'Grade'],
        rows: [
          ['S101', 'CS201', 'Aarav', 'DSA', 'CS', 'Dr. Rao', 'A'],
          ['S101', 'CS302', 'Aarav', 'DBMS', 'CS', 'Dr. Rao', 'A'],
          ['S102', 'CS302', 'Meera', 'DBMS', 'CS', 'Dr. Rao', 'B+'],
          ['S103', 'CS201', 'Kabir', 'DSA', 'CS', 'Dr. Rao', 'A-'],
        ],
      },
    ],
    sqlDdl: `CREATE TABLE enrollment_1nf (
  student_id VARCHAR(10),
  course_id  VARCHAR(10),
  student_name VARCHAR(80),
  course_title VARCHAR(100),
  dept_name VARCHAR(60),
  dept_head VARCHAR(80),
  grade CHAR(2),
  PRIMARY KEY (student_id, course_id)
);`,
  },
  {
    id: '2NF',
    title: 'Second Normal Form (2NF — No Partial Dependencies)',
    rule: 'Split out attributes that depend on only part of the composite key (StudentID, CourseID).',
    resolvedIssues: [
      'StudentName stored once per student in Students table.',
      'Course details stored once per course in Courses table.',
    ],
    remainingIssues: [
      'Transitive dependency inside Courses: CourseID -> DeptName -> DeptHead.',
      'Changing the department chair still requires updating every course in that department.',
    ],
    functionalDeps: [
      'StudentID -> StudentName',
      '(StudentID, CourseID) -> Grade',
      'CourseID -> CourseTitle, DeptName',
      'DeptName -> DeptHead [Transitive FD]',
    ],
    tables: [
      {
        name: 'Students',
        pk: ['StudentID'],
        columns: ['StudentID', 'StudentName'],
        rows: [
          ['S101', 'Aarav'],
          ['S102', 'Meera'],
          ['S103', 'Kabir'],
        ],
      },
      {
        name: 'Courses_2NF',
        pk: ['CourseID'],
        columns: ['CourseID', 'CourseTitle', 'DeptName', 'DeptHead'],
        rows: [
          ['CS201', 'DSA', 'CS', 'Dr. Rao'],
          ['CS302', 'DBMS', 'CS', 'Dr. Rao'],
        ],
      },
      {
        name: 'Enrollments',
        pk: ['StudentID', 'CourseID'],
        fk: ['StudentID', 'CourseID'],
        columns: ['StudentID', 'CourseID', 'Grade'],
        rows: [
          ['S101', 'CS201', 'A'],
          ['S101', 'CS302', 'A'],
          ['S102', 'CS302', 'B+'],
        ],
      },
    ],
    sqlDdl: `CREATE TABLE students (
  student_id VARCHAR(10) PRIMARY KEY,
  student_name VARCHAR(80) NOT NULL
);

CREATE TABLE courses_2nf (
  course_id VARCHAR(10) PRIMARY KEY,
  course_title VARCHAR(100) NOT NULL,
  dept_name VARCHAR(60) NOT NULL,
  dept_head VARCHAR(80) NOT NULL
);

CREATE TABLE enrollments (
  student_id VARCHAR(10) REFERENCES students(student_id),
  course_id  VARCHAR(10) REFERENCES courses_2nf(course_id),
  grade CHAR(2),
  PRIMARY KEY (student_id, course_id)
);`,
  },
  {
    id: '3NF',
    title: 'Third Normal Form (3NF — No Transitive Dependencies)',
    rule: 'Every non-prime attribute depends directly on the key, the whole key, and nothing but the key.',
    resolvedIssues: [
      'Moved DeptName -> DeptHead into dedicated Departments table.',
      'Guaranteed lossless-join AND dependency-preserving decomposition.',
    ],
    remainingIssues: [
      'If an instructor teaches only one course (Instructor -> CourseID where Instructor is non-superkey), BCNF strictness applies.',
    ],
    functionalDeps: [
      'StudentID -> StudentName',
      'DeptName -> DeptHead',
      'CourseID -> CourseTitle, DeptName',
      '(StudentID, CourseID) -> Grade',
    ],
    tables: [
      {
        name: 'Departments',
        pk: ['DeptName'],
        columns: ['DeptName', 'DeptHead'],
        rows: [['CS', 'Dr. Rao']],
      },
      {
        name: 'Courses',
        pk: ['CourseID'],
        fk: ['DeptName'],
        columns: ['CourseID', 'CourseTitle', 'DeptName'],
        rows: [
          ['CS201', 'DSA', 'CS'],
          ['CS302', 'DBMS', 'CS'],
        ],
      },
      {
        name: 'Enrollments',
        pk: ['StudentID', 'CourseID'],
        fk: ['StudentID', 'CourseID'],
        columns: ['StudentID', 'CourseID', 'Grade'],
        rows: [
          ['S101', 'CS201', 'A'],
          ['S101', 'CS302', 'A'],
          ['S102', 'CS302', 'B+'],
        ],
      },
    ],
    sqlDdl: `CREATE TABLE departments (
  dept_name VARCHAR(60) PRIMARY KEY,
  dept_head VARCHAR(80) NOT NULL
);

CREATE TABLE courses (
  course_id VARCHAR(10) PRIMARY KEY,
  course_title VARCHAR(100) NOT NULL,
  dept_name VARCHAR(60) NOT NULL REFERENCES departments(dept_name)
);

CREATE TABLE enrollments (
  student_id VARCHAR(10) NOT NULL,
  course_id  VARCHAR(10) NOT NULL REFERENCES courses(course_id),
  grade CHAR(2),
  PRIMARY KEY (student_id, course_id)
);`,
  },
  {
    id: 'BCNF',
    title: 'Boyce-Codd Normal Form (BCNF — Every Determinant is a Superkey)',
    rule: 'For every non-trivial FD X -> Y, X MUST be a superkey. Zero FD-induced redundancy remains.',
    resolvedIssues: [
      'Every determinant across all relations is strictly a candidate/superkey.',
      'Insertion, update, and deletion anomalies eliminated completely.',
    ],
    remainingIssues: [],
    functionalDeps: [
      'DeptName (PK) -> DeptHead',
      'CourseID (PK) -> CourseTitle, DeptName',
      'InstructorID (PK) -> CourseID',
      '(StudentID, InstructorID) (PK) -> Grade',
    ],
    tables: [
      {
        name: 'Departments',
        pk: ['DeptName'],
        columns: ['DeptName', 'DeptHead'],
        rows: [['CS', 'Dr. Rao']],
      },
      {
        name: 'Instructor_Course',
        pk: ['InstructorID'],
        fk: ['CourseID'],
        columns: ['InstructorID', 'CourseID'],
        rows: [
          ['I01', 'CS201'],
          ['I02', 'CS302'],
        ],
      },
      {
        name: 'Student_Grades',
        pk: ['StudentID', 'InstructorID'],
        fk: ['InstructorID'],
        columns: ['StudentID', 'InstructorID', 'Grade'],
        rows: [
          ['S101', 'I01', 'A'],
          ['S101', 'I02', 'A'],
          ['S102', 'I02', 'B+'],
        ],
      },
    ],
    sqlDdl: `-- BCNF: Every FD left-hand side is an explicit PRIMARY KEY
CREATE TABLE departments (
  dept_name VARCHAR(60) PRIMARY KEY,
  dept_head VARCHAR(80) NOT NULL
);

CREATE TABLE instructor_course (
  instructor_id VARCHAR(10) PRIMARY KEY,
  course_id VARCHAR(10) NOT NULL
);

CREATE TABLE student_grades (
  student_id VARCHAR(10) NOT NULL,
  instructor_id VARCHAR(10) NOT NULL REFERENCES instructor_course(instructor_id),
  grade CHAR(2),
  PRIMARY KEY (student_id, instructor_id)
);`,
  },
];

export function NormalizationSandbox() {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const stage = STAGES[stageIdx];

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(stage.sqlDdl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-5">
      {/* Stage Stepper */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-xl">
        {STAGES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              stageIdx === idx
                ? 'bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {idx}. {item.id}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {stage.title}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{stage.rule}</p>

            <div className="mt-5 space-y-5">
              {stage.tables.map((tbl) => (
                <div key={tbl.name} className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {tbl.name}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="font-mono text-blue-700 dark:text-blue-400">
                      PK: ({tbl.pk.join(', ')})
                    </span>
                    {tbl.fk && tbl.fk.length > 0 && (
                      <>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-emerald-700 dark:text-emerald-400">
                          FK: {tbl.fk.join(', ')}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 dark:bg-slate-800/70">
                        <tr>
                          {tbl.columns.map((col) => {
                            const isPk = tbl.pk.includes(col);
                            return (
                              <th
                                key={col}
                                className={`py-2 px-3 font-mono font-semibold border-b border-slate-200 dark:border-slate-800 whitespace-nowrap ${
                                  isPk
                                    ? 'text-blue-700 dark:text-blue-400 underline underline-offset-4'
                                    : 'text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {col}
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-mono">
                        {tbl.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-slate-900">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="py-2 px-3 text-slate-700 dark:text-slate-300 whitespace-nowrap"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Generated SQL DDL ({stage.id})
              </span>
              <button
                type="button"
                onClick={handleCopySql}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied SQL' : 'Copy SQL'}
              </button>
            </div>
            <pre className="p-3.5 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
              <code>{stage.sqlDdl}</code>
            </pre>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2">
              Active Functional Dependencies
            </p>
            <ul className="space-y-1.5 text-xs font-mono text-slate-700 dark:text-slate-300">
              {stage.functionalDeps.map((fd) => (
                <li key={fd} className="p-2 rounded-md bg-slate-50 dark:bg-slate-800/70">
                  {fd}
                </li>
              ))}
            </ul>
          </div>

          {stage.resolvedIssues.length > 0 && (
            <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Resolved at {stage.id}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {stage.resolvedIssues.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          {stage.remainingIssues.length > 0 && (
            <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Remaining Anomalies</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {stage.remainingIssues.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              type="button"
              disabled={stageIdx === 0}
              onClick={() => setStageIdx((p) => Math.max(0, p - 1))}
              className="flex-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
            >
              Previous Form
            </button>
            <button
              type="button"
              disabled={stageIdx === STAGES.length - 1}
              onClick={() => setStageIdx((p) => Math.min(STAGES.length - 1, p + 1))}
              className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap"
            >
              Next Normal Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
