"use client";

import { useState } from "react";

export function CopyBadge({
  pageUrl,
  snippet,
}: {
  pageUrl: string;
  snippet: string;
}) {
  const [copied, setCopied] = useState<"link" | "snippet" | null>(null);

  async function copy(value: string, kind: "link" | "snippet") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
    } catch {
      setCopied(null);
    }
  }

  return (
    <section className="copy-badge" aria-labelledby="featured-badge-heading">
      <h2 id="featured-badge-heading">Featured on What&apos;s Next SK9</h2>
      <p>
        If this listing is useful, you can link back to it. Copy the page address or the short HTML snippet.
      </p>
      <p className="copy-url">
        <a href={pageUrl}>{pageUrl}</a>
      </p>
      <div className="copy-actions">
        <button className="button button-inline" type="button" onClick={() => copy(pageUrl, "link")}>
          {copied === "link" ? "Link copied" : "Copy page link"}
        </button>
        <button className="button button-inline button-secondary" type="button" onClick={() => copy(snippet, "snippet")}>
          {copied === "snippet" ? "Snippet copied" : "Copy badge snippet"}
        </button>
      </div>
      <pre className="snippet">{snippet}</pre>
      <p className="form-status success" role="status" aria-live="polite">
        {copied === "link" ? "Page link copied." : copied === "snippet" ? "Badge snippet copied." : ""}
      </p>
    </section>
  );
}
