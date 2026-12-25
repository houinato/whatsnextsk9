import Link from "next/link";
import { businessPath, getCategory, type DirectoryBusiness } from "@/lib/directory";

export function BusinessCard({ business }: { business: DirectoryBusiness }) {
  const category = getCategory(business.category);

  return (
    <article className="directory-card">
      {category ? <p className="kicker">{category.shortName}</p> : null}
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
  );
}
