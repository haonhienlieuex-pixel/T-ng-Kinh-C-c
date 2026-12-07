import { Chapter, Formula, Lesson, Resource, Subject } from '../types/curriculum';

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s.+\-*/=^()°]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export type SearchResultType = 'lesson' | 'formula' | 'chapter' | 'subject' | 'resource';

export interface SearchHit {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  url: string;
  subjectSlug?: string;
  score: number;
}

export function searchCurriculum(
  query: string,
  data: {
    subjects: Subject[];
    chapters: Chapter[];
    lessons: Lesson[];
    formulas: Formula[];
    resources: Resource[];
  }
): SearchHit[] {
  const normalizedQuery = normalizeVietnamese(query);
  if (!normalizedQuery) return [];

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const hits: SearchHit[] = [];

  const scoreFields = (primary: string, secondary: string): number => {
    const p = normalizeVietnamese(primary);
    const s = normalizeVietnamese(secondary);
    let score = 0;

    if (p === normalizedQuery) score += 120;
    else if (p.startsWith(normalizedQuery)) score += 90;
    else if (p.includes(normalizedQuery)) score += 65;

    if (s.includes(normalizedQuery)) score += 30;

    let allTokensMatch = true;
    for (const token of tokens) {
      const inPrimary = p.includes(token);
      const inSecondary = s.includes(token);
      if (inPrimary) score += 20;
      else if (inSecondary) score += 8;
      else allTokensMatch = false;
    }

    if (allTokensMatch && tokens.length > 1) score += 25;
    return score;
  };

  for (const subject of data.subjects) {
    const score = scoreFields(
      `${subject.name} ${subject.englishName}`,
      `${subject.description} ${subject.featuredTopics.join(' ')}`
    );
    if (score > 0) {
      hits.push({
        id: subject.id,
        type: 'subject',
        title: subject.name,
        subtitle: subject.textbookTitle,
        url: `/mon/${subject.slug}`,
        subjectSlug: subject.slug,
        score,
      });
    }
  }

  for (const chapter of data.chapters) {
    const subjectName =
      data.subjects.find((s) => s.slug === chapter.subjectSlug)?.name ?? chapter.subjectSlug;
    const score = scoreFields(chapter.title, `${chapter.description} ${subjectName}`);
    if (score > 0) {
      hits.push({
        id: chapter.id,
        type: 'chapter',
        title: chapter.title,
        subtitle: `${subjectName} · ${chapter.volume}`,
        url: `/mon/${chapter.subjectSlug}#${chapter.id}`,
        subjectSlug: chapter.subjectSlug,
        score,
      });
    }
  }

  for (const lesson of data.lessons) {
    const subjectName =
      data.subjects.find((s) => s.slug === lesson.subjectSlug)?.name ?? lesson.subjectSlug;
    const score = scoreFields(
      lesson.title,
      `${lesson.keywords.join(' ')} ${lesson.keyConcepts.join(' ')} ${lesson.theorySummary.join(' ')}`
    );
    if (score > 0) {
      hits.push({
        id: lesson.id,
        type: 'lesson',
        title: lesson.title,
        subtitle: `${subjectName} · Bài học (${lesson.estimatedMinutes} phút)`,
        url: `/bai-hoc/${lesson.id}`,
        subjectSlug: lesson.subjectSlug,
        score: score + 5,
      });
    }
  }

  for (const formula of data.formulas) {
    const subjectName =
      data.subjects.find((s) => s.slug === formula.subjectSlug)?.name ?? formula.subjectSlug;
    const score = scoreFields(
      `${formula.name} ${formula.topic}`,
      `${formula.plainText} ${formula.conditions} ${formula.variables.map((v) => v.meaning).join(' ')}`
    );
    if (score > 0) {
      hits.push({
        id: formula.id,
        type: 'formula',
        title: formula.name,
        subtitle: `${subjectName} · Công thức (${formula.topic})`,
        url: `/cong-thuc?q=${encodeURIComponent(formula.name)}`,
        subjectSlug: formula.subjectSlug,
        score: score + 8,
      });
    }
  }

  for (const resource of data.resources) {
    const score = scoreFields(resource.title, `${resource.description} ${resource.provider}`);
    if (score > 0) {
      hits.push({
        id: resource.id,
        type: 'resource',
        title: resource.title,
        subtitle: `Nguồn học liệu · ${resource.provider}`,
        url: `/hoc-lieu?q=${encodeURIComponent(resource.title)}`,
        score,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score);
}
