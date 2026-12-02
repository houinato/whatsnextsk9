import type { Metadata } from "next";
import { IssueCard } from "@/components/issue-card";
import { getIssues } from "@/lib/issues";
import { alternatesFor, firstIssueMessage, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Issues",
  description: `Every Friday note from ${siteName}, for families in Wilmslow, Handforth, Alderley Edge and Styal.`,
  alternates: alternatesFor("/issues"),
  openGraph: {
    title: `Issues · ${siteName}`,
    description: `Every Friday note from ${siteName}.`,
    url: "/issues",
  },
};

export default function IssuesPage() {
  const issues = getIssues();

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">Archive</p>
        <h1>Issues</h1>
        <p>
          {issues.length > 0
            ? "Each note stays here after it goes out on Friday. Newest first."
            : "Each Friday note will stay here after it goes out."}
        </p>
      </header>
      {issues.length > 0 ? (
        <ul className="issue-list">
          {issues.map((issue) => (
            <li key={issue.slug}>
              <IssueCard issue={issue} heading="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-card">
          <p>{firstIssueMessage}</p>
        </div>
      )}
    </div>
  );
}
