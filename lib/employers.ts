/**
 * Local employers, training providers and schemes offering apprenticeships
 * and/or work experience near Wilmslow and SK9.
 * Facts checked on 31 December 2026. Use the source data as-is.
 * British English.
 */

import employersJson from "@/lib/data/employers.json";

export const employersCheckedOn = "2026-12-31";
export const employersCheckedOnLabel = "31 December 2026";
export const employersCheckedOnShort = "31 Dec 2026";

export type OpportunityCategory = "apprenticeship_only" | "work_experience_only" | "both";
export type ListingType = "employer" | "training_provider" | "scheme";

export type Employer = {
  id: string;
  organisation: string;
  town: string;
  postcode_area: string;
  area_group: string;
  sector: string;
  opportunity_types: string[];
  category: OpportunityCategory;
  minimum_age: string;
  example_roles: string[];
  how_to_apply: string;
  source_url: string;
  extra_sources: string[];
  notes: string;
  interest_tags: string[];
  study_subjects: string[];
  listing_type: ListingType;
  verified_date: string;
  quiz_eligible: boolean;
};

export const employers = employersJson as Employer[];

export const FIND_AN_APPRENTICESHIP_URL =
  "https://www.findapprenticeship.service.gov.uk/apprenticeshipsearch";

const employersById = new Map(employers.map((employer) => [employer.id, employer]));

if (employers.length !== 29) {
  throw new Error(`The apprenticeships list should have 29 verified entries, found ${employers.length}.`);
}

export function getEmployer(id: string): Employer | undefined {
  return employersById.get(id);
}

export function employerPath(id: string): string {
  return `/apprenticeships/${id}`;
}

export function listingEmployers(): Employer[] {
  return employers.filter((employer) => employer.listing_type === "employer");
}

export function providersAndSchemes(): Employer[] {
  return employers.filter(
    (employer) => employer.listing_type === "training_provider" || employer.listing_type === "scheme",
  );
}

export function quizMatchableEmployers(): Employer[] {
  return employers.filter((employer) => employer.quiz_eligible && employer.listing_type === "employer");
}

export function uniqueSectors(list: Employer[] = listingEmployers()): string[] {
  return [...new Set(list.map((employer) => employer.sector))].sort((a, b) => a.localeCompare(b, "en-GB"));
}

export function uniqueAreas(list: Employer[] = listingEmployers()): string[] {
  return [...new Set(list.map((employer) => employer.area_group))].sort((a, b) => a.localeCompare(b, "en-GB"));
}

export function categoryLabel(category: OpportunityCategory): string {
  if (category === "apprenticeship_only") return "Apprenticeship";
  if (category === "work_experience_only") return "Work experience";
  return "Both";
}

export function listingTypeLabel(type: ListingType): string {
  if (type === "training_provider") return "Training provider";
  if (type === "scheme") return "Scheme";
  return "Employer";
}

export function offersApprenticeship(employer: Employer): boolean {
  return employer.category === "apprenticeship_only" || employer.category === "both";
}

export function offersWorkExperience(employer: Employer): boolean {
  return employer.category === "work_experience_only" || employer.category === "both";
}

const MONTHS: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

export type ClosingInfo = {
  isoDate: string;
  label: string;
  liveVacancy: boolean;
};

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const month = String(monthIndex + 1).padStart(2, "0");
  const date = String(day).padStart(2, "0");
  return `${year}-${month}-${date}`;
}

/** Pull a closing date from the verified notes. Does not invent dates. */
export function parseClosingInfo(employer: Employer): ClosingInfo | null {
  const notes = employer.notes;
  const liveVacancy = /\blive vacanc/i.test(notes);

  const named = notes.match(
    /closes(?:\s+today,)?\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)?\s*(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/i,
  );
  if (named) {
    const day = Number(named[1]);
    const month = MONTHS[named[2].toLowerCase()];
    const year = Number(named[3]);
    if (month === undefined) return null;
    return {
      isoDate: toIsoDate(year, month, day),
      label: `${day} ${named[2]} ${year}`,
      liveVacancy,
    };
  }

  const closedOn = notes.match(
    /closed on\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)?\s*(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/i,
  );
  if (closedOn) {
    const day = Number(closedOn[1]);
    const month = MONTHS[closedOn[2].toLowerCase()];
    const year = Number(closedOn[3]);
    if (month === undefined) return null;
    return {
      isoDate: toIsoDate(year, month, day),
      label: `${day} ${closedOn[2]} ${year}`,
      liveVacancy: false,
    };
  }

  return null;
}

export function isLiveVacancy(employer: Employer): boolean {
  return /\blive vacanc/i.test(employer.notes);
}

export function daysUntil(isoDate: string, todayIso: string): number {
  const close = Date.parse(`${isoDate}T00:00:00Z`);
  const today = Date.parse(`${todayIso}T00:00:00Z`);
  return Math.round((close - today) / 86_400_000);
}

export function isClosingSoon(employer: Employer, todayIso: string, withinDays = 14): boolean {
  const closing = parseClosingInfo(employer);
  if (!closing || !closing.liveVacancy) return false;
  const days = daysUntil(closing.isoDate, todayIso);
  return days >= 0 && days <= withinDays;
}

export function closingHasPassed(employer: Employer, todayIso: string): boolean {
  const closing = parseClosingInfo(employer);
  if (!closing) return false;
  return daysUntil(closing.isoDate, todayIso) < 0;
}

/** Lower is closer to SK9. Used for quiz tie-breaks. */
export function sk9Proximity(employer: Employer): number {
  const area = employer.area_group;
  if (area === "Wilmslow") return 0;
  if (area === "Handforth") return 1;
  if (area === "Alderley Edge / Alderley Park") return 2;
  if (area === "Manchester Airport") return 3;
  if (area === "Knutsford") return 4;
  if (area === "Macclesfield") return 5;
  if (area === "Cheshire East") return 6;
  if (area === "Cheshire") return 7;
  if (area === "Crewe (Cheshire East)") return 8;
  if (area === "Manchester") return 9;
  return 10;
}

export function isoDateInLondon(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
