import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyBadge } from "@/components/copy-badge";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import {
  businesses,
  businessPath,
  categoryPath,
  directoryCheckedOnLabel,
  getBusiness,
  getBusinessGroups,
  getCategory,
} from "@/lib/directory";
import { breadcrumbList, localBusinessJsonLd } from "@/lib/schema";
import { absoluteUrl, alternatesFor, pageTitle, siteName } from "@/lib/site";

type BusinessRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({ params }: BusinessRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) return { title: "Listing not found" };

  const path = businessPath(business.slug);
  const title = `${business.name} in Wilmslow (SK9)`;
  const description = `${business.name}: ${business.summary} Listed in the ${siteName} directory of local businesses seen in SK9 Facebook groups.`;

  return {
    title: { absolute: pageTitle(title) },
    description,
    alternates: alternatesFor(path),
    openGraph: {
      title: `${title} · ${siteName}`,
      description,
      url: path,
    },
  };
}

export default async function BusinessPage({ params }: BusinessRouteProps) {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) notFound();

  const category = getCategory(business.category);
  if (!category) notFound();

  const groups = getBusinessGroups(business);
  const pageUrl = absoluteUrl(businessPath(business.slug));
  const snippet = `<a href="${pageUrl}">Featured on What's Next SK9</a>`;
  const websites = business.websites ?? (business.website ? [business.website] : []);

  return (
    <article className="wrap issue-layout">
      <header className="page-intro">
        <p className="kicker">
          <Link href="/directory">Directory</Link>
          {" · "}
          <Link href={categoryPath(category.slug)}>{category.name}</Link>
        </p>
        <h1>{business.name}</h1>
        <p>{business.summary}</p>
      </header>

      <div className="page-card">
        <h2>What they offer</h2>
        <p>{business.offer}</p>
        {business.area ? (
          <p>
            <strong>Area:</strong> {business.area}
          </p>
        ) : null}
        {websites.length > 0 ? (
          <p>
            <strong>{websites.length === 1 ? "Website:" : "Websites:"}</strong>{" "}
            {websites.map((website, index) => (
              <span key={website}>
                {index > 0 ? " · " : null}
                <a href={website} rel="noopener noreferrer">
                  {website.replace(/^https:\/\//, "")}
                </a>
              </span>
            ))}
          </p>
        ) : null}
        {business.phone ? (
          <p>
            <strong>Phone:</strong> <a href={`tel:${business.phone.replaceAll(" ", "")}`}>{business.phone}</a>
          </p>
        ) : null}
        {business.notes?.map((note) => (
          <p key={note} className="muted">
            {note}
          </p>
        ))}
        <p className="muted">
          Details were taken from public Facebook group posts checked on {directoryCheckedOnLabel}. Confirm anything
          you plan to use with the business itself.
        </p>
      </div>

      <section className="band" aria-labelledby="groups-heading">
        <h2 id="groups-heading">Local Facebook groups they posted in</h2>
        <ul className="plain-list">
          {groups.map((group) => (
            <li key={group.slug}>
              <a href={group.url} rel="noopener noreferrer">
                {group.name}
              </a>
              {` · ${group.membersLabel} members`}
            </li>
          ))}
        </ul>
      </section>

      <CopyBadge pageUrl={pageUrl} snippet={snippet} />

      <NewsletterCta idPrefix={`business-${business.slug}`} />

      <JsonLd
        data={[
          localBusinessJsonLd(business, category),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Directory", path: "/directory" },
            { name: category.name, path: categoryPath(category.slug) },
            { name: business.name, path: businessPath(business.slug) },
          ]),
        ]}
      />
    </article>
  );
}
