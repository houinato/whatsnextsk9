import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IssueBody } from "@/components/issue-body";
import { JsonLd } from "@/components/json-ld";
import {
  checkedOnNote,
  formatIssueDate,
  getAdjacentIssues,
  getIssue,
  getIssues,
  issueMarkdown,
  issueTimestamp,
} from "@/lib/issues";
import { absoluteUrl, alternatesFor, pageTitle, siteName } from "@/lib/site";

type IssueRouteProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Cache Components rejects an empty `generateStaticParams` list. Until the first
 * issue file exists, return a slug that is not an issue so the build can validate
 * the route. The page responds with not found for that slug.
 */
const BUILD_PLACEHOLDER_SLUG = "__placeholder__";

export function generateStaticParams() {
  const issues = getIssues();
  if (issues.length === 0) return [{ slug: BUILD_PLACEHOLDER_SLUG }];
  return issues.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({ params }: IssueRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) {
    return { title: "Issue not found" };
  }

  const title = pageTitle(issue.title);
  const path = `/issues/${issue.slug}`;

  return {
    title: { absolute: title },
    description: issue.preview,
    alternates: alternatesFor(path),
    openGraph: {
      type: "article",
      title,
      description: issue.preview,
      url: path,
      publishedTime: issueTimestamp(issue.date).toISOString(),
      modifiedTime: issueTimestamp(issue.date).toISOString(),
      locale: "en_GB",
    },
  };
}

export default async function IssuePage({ params }: IssueRouteProps) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();

  const { newer, older } = getAdjacentIssues(issue.slug);
  const url = absoluteUrl(`/issues/${issue.slug}`);
  const siteUrl = absoluteUrl("/");

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: issue.title,
    description: issue.preview,
    datePublished: issueTimestamp(issue.date).toISOString(),
    dateModified: issueTimestamp(issue.date).toISOString(),
    inLanguage: "en-GB",
    mainEntityOfPage: url,
    url,
    author: { "@id": `${siteUrl}/#organisation` },
    publisher: { "@id": `${siteUrl}/#organisation` },
    isPartOf: { "@id": `${siteUrl}/#blog` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Issues", item: absoluteUrl("/issues") },
      { "@type": "ListItem", position: 3, name: issue.title, item: url },
    ],
  };

  return (
    <article className="wrap issue-layout">
      <header className="issue-header">
        <p className="kicker">
          Issue {issue.number}
          {" · "}
          <Link href="/issues">All issues</Link>
        </p>
        <h1>{issue.title}</h1>
        <p className="issue-date">
          <time dateTime={issue.date}>{formatIssueDate(issue.date)}</time>
        </p>
        <p className="checked-note">{checkedOnNote(issue.date)}</p>
      </header>
      <IssueBody markdown={issueMarkdown(issue.content)} />
      {newer || older ? (
        <nav className="pager" aria-label="Other issues">
          {newer ? <Link href={`/issues/${newer.slug}`}>Newer: {newer.title}</Link> : null}
          {older ? <Link href={`/issues/${older.slug}`}>Older: {older.title}</Link> : null}
        </nav>
      ) : null}
      <p className="muted">
        <Link href="/#signup">Get the next one by email</Link>
        {" · "}
        {siteName}
      </p>
      <JsonLd data={[article, breadcrumb]} />
    </article>
  );
}
