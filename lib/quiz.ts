/**
 * SK9 careers-match quiz. Scoring stays in the browser.
 * No login and no personal data. British English.
 */

import quizJson from "@/lib/data/quiz.json";
import {
  offersApprenticeship,
  offersWorkExperience,
  quizMatchableEmployers,
  sk9Proximity,
  type Employer,
} from "@/lib/employers";

export type InterestTagId =
  | "hands_on"
  | "outdoors"
  | "animals"
  | "science"
  | "tech"
  | "creative"
  | "people"
  | "sport"
  | "business"
  | "food"
  | "engineering"
  | "public_service"
  | "aviation"
  | "retail"
  | "heritage";

export type QuizAnswer = {
  id: string;
  text: string;
  weights: Partial<Record<InterestTagId, number>>;
};

export type QuizQuestion = {
  id: string;
  section: string;
  text: string;
  max_choices: number;
  answers: QuizAnswer[];
};

export type QuizSection = {
  id: string;
  title: string;
};

export type ResultCategory = {
  title: string;
  copy: string;
};

export type QuizData = {
  title: string;
  version: string;
  privacy: string;
  audience: string;
  interest_tags: { id: InterestTagId; label: string }[];
  employer_tag_map: Record<string, InterestTagId>;
  sections: QuizSection[];
  questions: QuizQuestion[];
  scoring: {
    method: string;
    tie_break: string[];
    top_career_areas: number;
    employers_per_area: number;
    exclude_from_matching: string;
    filters_from_q9: Record<string, string>;
    no_match_fallback: string;
  };
  result_categories: Record<InterestTagId, ResultCategory>;
  result_copy: {
    heading: string;
    intro: string;
    area_line: string;
    employer_line: string;
    apply_label: string;
    disclaimer: string;
    next_steps_heading: string;
    parents_note: string;
  };
};

export const quiz = quizJson as QuizData;

export type QuizAnswers = Record<string, string[]>;

export type TagScores = Record<InterestTagId, number>;

export type RankedEmployer = {
  employer: Employer;
  score: number;
  matchingTags: number;
};

export type CareerAreaResult = {
  tagId: InterestTagId;
  title: string;
  copy: string;
  score: number;
  employers: RankedEmployer[];
  filledFromFallback: boolean;
};

export type QuizResult = {
  tagScores: TagScores;
  areas: CareerAreaResult[];
  rankedEmployers: RankedEmployer[];
  usedFallback: boolean;
  q9: string | undefined;
};

const TAG_IDS = quiz.interest_tags.map((tag) => tag.id);

function emptyScores(): TagScores {
  return Object.fromEntries(TAG_IDS.map((id) => [id, 0])) as TagScores;
}

export function employerTagIds(employer: Employer): InterestTagId[] {
  return employer.interest_tags
    .map((label) => quiz.employer_tag_map[label])
    .filter((id): id is InterestTagId => Boolean(id));
}

export function scoreAnswers(answers: QuizAnswers): TagScores {
  const scores = emptyScores();
  for (const question of quiz.questions) {
    const chosen = answers[question.id] ?? [];
    for (const answerId of chosen) {
      const answer = question.answers.find((item) => item.id === answerId);
      if (!answer) continue;
      for (const [tag, weight] of Object.entries(answer.weights) as [InterestTagId, number][]) {
        scores[tag] += weight;
      }
    }
  }
  return scores;
}

function employerScore(employer: Employer, tagScores: TagScores): { score: number; matchingTags: number } {
  const tags = employerTagIds(employer);
  let score = 0;
  let matchingTags = 0;
  for (const tag of tags) {
    const value = tagScores[tag] ?? 0;
    score += value;
    if (value > 0) matchingTags += 1;
  }
  return { score, matchingTags };
}

function q9Preference(employer: Employer, q9: string | undefined): number {
  if (q9 === "q9a") return offersApprenticeship(employer) ? 0 : 1;
  if (q9 === "q9b") return offersWorkExperience(employer) ? 0 : 1;
  return 0;
}

export function compareEmployers(a: RankedEmployer, b: RankedEmployer, q9?: string): number {
  const preference = q9Preference(a.employer, q9) - q9Preference(b.employer, q9);
  if (preference !== 0) return preference;
  if (b.score !== a.score) return b.score - a.score;
  if (b.matchingTags !== a.matchingTags) return b.matchingTags - a.matchingTags;
  const proximity = sk9Proximity(a.employer) - sk9Proximity(b.employer);
  if (proximity !== 0) return proximity;
  const bothA = a.employer.category === "both" ? 0 : 1;
  const bothB = b.employer.category === "both" ? 0 : 1;
  if (bothA !== bothB) return bothA - bothB;
  return a.employer.organisation.localeCompare(b.employer.organisation, "en-GB");
}

export function rankEmployers(tagScores: TagScores, q9?: string): RankedEmployer[] {
  return quizMatchableEmployers()
    .map((employer) => {
      const { score, matchingTags } = employerScore(employer, tagScores);
      return { employer, score, matchingTags };
    })
    .sort((a, b) => compareEmployers(a, b, q9));
}

function employersForTag(tagId: InterestTagId, ranked: RankedEmployer[]): RankedEmployer[] {
  return ranked.filter((item) => employerTagIds(item.employer).includes(tagId));
}

export function buildQuizResult(answers: QuizAnswers): QuizResult {
  const tagScores = scoreAnswers(answers);
  const q9 = answers.q9?.[0];
  const rankedEmployers = rankEmployers(tagScores, q9);

  const rankedTags = [...TAG_IDS].sort((a, b) => {
    if (tagScores[b] !== tagScores[a]) return tagScores[b] - tagScores[a];
    return TAG_IDS.indexOf(a) - TAG_IDS.indexOf(b);
  });

  const topTags = rankedTags.filter((tag) => tagScores[tag] > 0).slice(0, quiz.scoring.top_career_areas);
  while (topTags.length < quiz.scoring.top_career_areas && topTags.length < rankedTags.length) {
    const next = rankedTags[topTags.length];
    if (!topTags.includes(next)) topTags.push(next);
    else break;
  }

  const usedIds = new Set<string>();
  let usedFallback = false;
  const areas: CareerAreaResult[] = [];

  for (const tagId of topTags) {
    const category = quiz.result_categories[tagId];
    const matched = employersForTag(tagId, rankedEmployers).filter((item) => item.score > 0);
    const picked: RankedEmployer[] = [];
    for (const item of matched) {
      if (picked.length >= quiz.scoring.employers_per_area) break;
      picked.push(item);
      usedIds.add(item.employer.id);
    }

    let filledFromFallback = false;
    if (picked.length < quiz.scoring.employers_per_area) {
      const fillers = rankedEmployers.filter((item) => !picked.some((pickedItem) => pickedItem.employer.id === item.employer.id));
      for (const item of fillers) {
        if (picked.length >= quiz.scoring.employers_per_area) break;
        picked.push(item);
        usedIds.add(item.employer.id);
        filledFromFallback = true;
        usedFallback = true;
      }
    }

    areas.push({
      tagId,
      title: category.title,
      copy: category.copy,
      score: tagScores[tagId],
      employers: picked,
      filledFromFallback,
    });
  }

  if (usedIds.size < 3) {
    usedFallback = true;
  }

  return { tagScores, areas, rankedEmployers, usedFallback, q9 };
}

export function questionsForSection(sectionId: string): QuizQuestion[] {
  return quiz.questions.filter((question) => question.section === sectionId);
}

if (quiz.questions.length !== 9) {
  throw new Error(`The careers quiz should have 9 questions, found ${quiz.questions.length}.`);
}
