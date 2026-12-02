import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

export type Issue = {
  slug: string;
  title: string;
  date: string;
  number: number;
  preview: string;
  content: string;
  highlights: string[];
};

const issuesDirectory = path.join(process.cwd(), "content", "issues");
const filenamePattern = /^(\d{4}-\d{2}-\d{2})\.md$/;
const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
const inlineMarkdownPattern = /\[([^\]]+)\]\([^)]+\)/g;
const emphasisPattern = /[*_`]/g;

function stripInlineMarkdown(value: string): string {
  return value.replace(inlineMarkdownPattern, "$1").replace(emphasisPattern, "").trim();
}

function highlightsFrom(markdown: string): string[] {
  const highlights: string[] = [];
  for (const line of markdown.split("\n")) {
    const match = /^###\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    highlights.push(stripInlineMarkdown(match[1]));
    if (highlights.length === 5) break;
  }
  return highlights;
}

function asIsoDate(value: unknown, filename: string): string {
  let iso = "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    iso = `${year}-${month}-${day}`;
  } else if (typeof value === "string" && isoDatePattern.test(value.trim())) {
    iso = value.trim();
  } else {
    throw new Error(
      `${filename} needs a frontmatter date in YYYY-MM-DD form. Quote it, for example date: "2026-12-04".`,
    );
  }

  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new Error(`${filename} has a frontmatter date that is not a real calendar day: ${iso}.`);
  }
  return iso;
}

function requiredText(value: unknown, filename: string, field: "title" | "preview"): string {
  if (typeof value !== "string" || value.trim() === "") {
    const hint =
      field === "title"
        ? "title (the issue title and email subject)"
        : "preview (the short text for the home page, archive and RSS feed)";
    throw new Error(`${filename} is missing a frontmatter ${hint}.`);
  }
  return value.trim();
}

function issueNumber(value: unknown, filename: string): number {
  const parsed = typeof value === "number" ? value : typeof value === "string" ? Number(value.trim()) : Number.NaN;
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new Error(`${filename} needs a positive integer frontmatter number, for example number: 1.`);
  }
  return parsed;
}

/** Drop a leading title heading. The page already shows the frontmatter title. */
export function issueMarkdown(markdown: string): string {
  return markdown.replace(/^\uFEFF?\s*#[ \t]+[^\n]*(?:\r?\n)+/, "").trim();
}

function readIssueFile(filename: string): Issue {
  const match = filenamePattern.exec(filename);
  if (!match) {
    throw new Error(`${filename} should be named YYYY-MM-DD.md, for example 2026-12-04.md.`);
  }

  const raw = fs.readFileSync(path.join(issuesDirectory, filename), "utf8");
  const parsed = matter(raw);
  const date = asIsoDate(parsed.data.date, filename);
  if (date !== match[1]) {
    throw new Error(`${filename} is dated ${match[1]} in the filename but ${date} in its frontmatter.`);
  }

  const content = parsed.content.trim();
  return {
    slug: match[1],
    title: requiredText(parsed.data.title, filename, "title"),
    date,
    number: issueNumber(parsed.data.number, filename),
    preview: requiredText(parsed.data.preview, filename, "preview"),
    content,
    highlights: highlightsFrom(content),
  };
}

export const getIssues = cache(function getIssues(): Issue[] {
  if (!fs.existsSync(issuesDirectory)) return [];
  const issues = fs
    .readdirSync(issuesDirectory)
    .filter((filename) => filename.endsWith(".md"))
    .map(readIssueFile)
    .sort((a, b) => {
      if (a.date === b.date) return b.number - a.number;
      return a.date < b.date ? 1 : -1;
    });

  const seenNumbers = new Set<number>();
  for (const issue of issues) {
    if (seenNumbers.has(issue.number)) {
      throw new Error(`Issue number ${issue.number} is used more than once in content/issues.`);
    }
    seenNumbers.add(issue.number);
  }
  return issues;
});

export function getIssue(slug: string): Issue | null {
  return getIssues().find((issue) => issue.slug === slug) ?? null;
}

export function getLatestIssue(): Issue | null {
  return getIssues()[0] ?? null;
}

export function getAdjacentIssues(slug: string): { newer: Issue | null; older: Issue | null } {
  const issues = getIssues();
  const index = issues.findIndex((issue) => issue.slug === slug);
  if (index === -1) return { newer: null, older: null };
  return {
    newer: issues[index - 1] ?? null,
    older: issues[index + 1] ?? null,
  };
}

const weekdayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  timeZone: "UTC",
});

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatIssueDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return `${weekdayFormat.format(date)} ${dayFormat.format(date)}`;
}

export function checkedOnNote(isoDate: string): string {
  return `Details in this issue were checked on ${formatIssueDate(isoDate)}. Please confirm them on the official pages before you travel or apply.`;
}

/** Noon-adjacent UTC so the calendar day stays Friday in the UK. */
export function issueTimestamp(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 7, 0, 0));
}
