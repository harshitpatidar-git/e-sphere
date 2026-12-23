import type { ExamPaper, ExamUnit, Subject, Topic } from '../types/esphere';

export function triggerMarkdownDownload(filename: string, content: string): void {
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = safeName.endsWith('.md') ? safeName : `${safeName}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function topicToMarkdown(topic: Topic, subject?: Subject): string {
  const lines: string[] = [];
  lines.push(`# ${topic.title}`);
  if (subject) {
    lines.push(`> Subject: ${subject.name} (${subject.code}) | Level: ${topic.difficulty} | Est. Study Time: ${topic.estimatedMinutes} min`);
  }
  lines.push('');
  lines.push(`## Curated Best Lecture`);
  lines.push(`- **Video:** ${topic.video.title}`);
  lines.push(`- **Channel:** ${topic.video.channel} (${topic.video.duration})`);
  lines.push(`- **Direct Link:** ${topic.video.youtubeUrl}`);
  lines.push(`- **Why This Lecture:** ${topic.video.rationale}`);
  if (topic.video.chapters.length > 0) {
    lines.push('');
    lines.push('### Key Timestamps');
    for (const ch of topic.video.chapters) {
      lines.push(`- \`${ch.time}\` — ${ch.label}`);
    }
  }

  lines.push('');
  lines.push('## Conceptual Summary');
  lines.push(topic.summary);

  if (topic.keyTakeaways.length > 0) {
    lines.push('');
    lines.push('## Short Revision Takeaways');
    for (const point of topic.keyTakeaways) {
      lines.push(`- ${point}`);
    }
  }

  if (topic.detailedNotes && topic.detailedNotes.length > 0) {
    lines.push('');
    lines.push('## Detailed Long Notes');
    for (const section of topic.detailedNotes) {
      lines.push(`### ${section.heading}`);
      lines.push(section.content);
      if (section.formulas && section.formulas.length > 0) {
        lines.push('');
        for (const f of section.formulas) {
          lines.push(`- **${f.label}:** \`${f.formula}\``);
          lines.push(`  - *Example:* ${f.example}${f.result ? ` → **${f.result}**` : ''}`);
          if (f.note) lines.push(`  - *Tip:* ${f.note}`);
        }
      }
      if (section.keyPoints && section.keyPoints.length > 0) {
        lines.push('');
        for (const kp of section.keyPoints) {
          lines.push(`- ${kp}`);
        }
      }
      lines.push('');
    }
  }

  if (topic.codeSnippets.length > 0) {
    lines.push('');
    lines.push('## Reference Implementations');
    for (const snippet of topic.codeSnippets) {
      lines.push(`### ${snippet.title}`);
      lines.push(`\`\`\`${snippet.language}`);
      lines.push(snippet.code);
      lines.push('```');
      lines.push('');
    }
  }

  if (topic.complexityTable.length > 0) {
    lines.push('## Complexity & Trade-Off Comparison');
    lines.push('| Operation / Algorithm | Best | Average | Worst | Space |');
    lines.push('| :--- | :--- | :--- | :--- | :--- |');
    for (const row of topic.complexityTable) {
      lines.push(`| ${row.operation} | ${row.best} | ${row.average} | ${row.worst} | ${row.space} |`);
    }
    lines.push('');
  }

  if (topic.examCheatSheet.length > 0) {
    lines.push('## High-Yield Exam Cheat Sheet');
    for (const item of topic.examCheatSheet) {
      lines.push(`- ${item}`);
    }
    lines.push('');
  }

  if (topic.commonMistakes.length > 0) {
    lines.push('## Common Exam & Interview Mistakes to Avoid');
    for (const mistake of topic.commonMistakes) {
      lines.push(`- ${mistake}`);
    }
    lines.push('');
  }

  if (topic.flashcards.length > 0) {
    lines.push('## Viva & Interview Flashcards');
    topic.flashcards.forEach((card, idx) => {
      lines.push(`**Q${idx + 1}. ${card.question}**`);
      lines.push(`Answer: ${card.answer}`);
      lines.push('');
    });
  }

  return lines.join('\n');
}

export function examUnitToMarkdown(unit: ExamUnit, paperName: string): string {
  const lines: string[] = [];
  lines.push(`# ${unit.unitNumber}: ${unit.title}`);
  lines.push(`> Paper: ${paperName} | Expected Weightage: ${unit.weightageHint}`);
  lines.push('');
  lines.push('## Official Syllabus Breakdown');
  for (const item of unit.syllabusTopics) {
    lines.push(`- ${item}`);
  }
  lines.push('');
  lines.push('## Curated YouTube Lecture');
  lines.push(`- **Title:** ${unit.video.title}`);
  lines.push(`- **Channel:** ${unit.video.channel} (${unit.video.duration})`);
  lines.push(`- **Link:** ${unit.video.youtubeUrl}`);
  lines.push(`- **Rationale:** ${unit.video.rationale}`);
  lines.push('');
  lines.push('## Tutorial Overview');
  lines.push(unit.tutorialSummary);
  lines.push('');
  lines.push('## Short Revision Notes');
  for (const note of unit.shortNotes) {
    lines.push(`- ${note}`);
  }
  lines.push('');
  if (unit.detailedNotes && unit.detailedNotes.length > 0) {
    lines.push('## Detailed Study Notes');
    for (const section of unit.detailedNotes) {
      lines.push(`### ${section.heading}`);
      lines.push(section.content);
      if (section.formulas && section.formulas.length > 0) {
        lines.push('');
        for (const f of section.formulas) {
          lines.push(`- **${f.label}:** \`${f.formula}\``);
          lines.push(`  - *Example:* ${f.example}${f.result ? ` → **${f.result}**` : ''}`);
          if (f.note) lines.push(`  - *Tip:* ${f.note}`);
        }
      }
      if (section.keyPoints && section.keyPoints.length > 0) {
        lines.push('');
        for (const kp of section.keyPoints) {
          lines.push(`- ${kp}`);
        }
      }
      lines.push('');
    }
  }
  lines.push('## High-Yield Exam Notes & Formulas');
  for (const imp of unit.importantExamNotes) {
    lines.push(`- ${imp}`);
  }
  lines.push('');
  if (unit.selfCheck.length > 0) {
    lines.push('## Practice Self-Check Questions');
    unit.selfCheck.forEach((q, idx) => {
      lines.push(`${idx + 1}. **${q.prompt}**`);
      q.options.forEach((opt, oIdx) => {
        const label = String.fromCharCode(65 + oIdx);
        lines.push(`   - ${label}. ${opt}`);
      });
      const correctLabel = String.fromCharCode(65 + q.correctIndex);
      lines.push(`   - *Correct Answer:* **${correctLabel}** — ${q.explanation}`);
      lines.push('');
    });
  }
  return lines.join('\n');
}

export function examPaperPackToMarkdown(paper: ExamPaper): string {
  const sections: string[] = [
    `# ${paper.name} (${paper.code}) — Complete Study Pack`,
    `> ${paper.description}`,
    '',
    '---',
    '',
  ];

  for (const unit of paper.units) {
    sections.push(examUnitToMarkdown(unit, paper.name));
    sections.push('---');
    sections.push('');
  }

  return sections.join('\n');
}
