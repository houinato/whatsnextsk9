"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  businessPath,
  categories,
  categoryPath,
  type DirectoryBusiness,
} from "@/lib/directory";

export function DirectoryBrowser({ businesses }: { businesses: DirectoryBusiness[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return businesses.filter((business) => {
      if (category !== "all" && business.category !== category) return false;
      if (!needle) return true;
      const haystack = [business.name, business.summary, business.offer, business.area ?? ""]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [businesses, category, query]);

  return (
    <div className="directory-browser">
      <form className="directory-filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label htmlFor="directory-search">Search the directory</label>
          <input
            id="directory-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, service or area"
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor="directory-category">Category</label>
          <select
            id="directory-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </form>

      <p className="muted" role="status">
        {results.length === 1 ? "1 business" : `${results.length} businesses`}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {results.length > 0 ? (
        <ul className="directory-list">
          {results.map((business) => {
            const categoryMeta = categories.find((item) => item.slug === business.category);
            return (
              <li key={business.slug}>
                <article className="directory-card">
                  <p className="kicker">
                    {categoryMeta ? (
                      <Link href={categoryPath(categoryMeta.slug)}>{categoryMeta.shortName}</Link>
                    ) : (
                      business.category
                    )}
                  </p>
                  <h2>
                    <Link href={businessPath(business.slug)}>{business.name}</Link>
                  </h2>
                  <p>{business.summary}</p>
                  {business.area ? <p className="muted">{business.area}</p> : null}
                  <p className="card-action">
                    <Link className="text-link" href={businessPath(business.slug)}>
                      View listing
                    </Link>
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="empty-card">
          <p>No businesses match that search. Try another name, or browse a category page.</p>
        </div>
      )}
    </div>
  );
}
