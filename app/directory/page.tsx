import type { Metadata } from "next";
import Link from "next/link";
import { DirectoryBrowser } from "@/components/directory-browser";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import {
  businesses,
  categories,
  categoryPath,
  directoryCheckedOnLabel,
} from "@/lib/directory";
import { breadcrumbList, collectionPage } from "@/lib/schema";
import { alternatesFor, siteName } from "@/lib/site";

const title = "Wilmslow & SK9 Local Business Directory";
const description =
  "A searchable directory of 55 local businesses seen in Wilmslow and SK9 Facebook groups, from food and trades to pets, classes and family services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/directory"),
  openGraph: {
    title: `${title} · ${siteName}`,
    description,
    url: "/directory",
  },
};

export default function DirectoryPage() {
  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">Wilmslow · SK9</p>
        <h1>Local business directory</h1>
        <p>
          Fifty-five local businesses that were posting in public Wilmslow-area Facebook groups when those groups
          were checked on {directoryCheckedOnLabel}. Search by name, or open a category page.
        </p>
        <p>
          Listings are not reviews or paid placements. Phone numbers, websites and areas appear only when they were
          verified in the scan. Civic and community posters sit on the <Link href="/groups">Local Groups</Link> page.
          Local apprenticeships and work experience are listed on the{" "}
          <Link href="/apprenticeships">apprenticeships page</Link>.
        </p>
      </header>

      <nav className="category-pills" aria-label="Directory categories">
        {categories.map((category) => (
          <Link key={category.slug} href={categoryPath(category.slug)}>
            {category.shortName}
          </Link>
        ))}
      </nav>

      <DirectoryBrowser businesses={businesses} />

      <NewsletterCta idPrefix="directory" />

      <JsonLd
        data={[
          collectionPage({
            path: "/directory",
            name: title,
            description,
            items: businesses.map((business) => ({
              name: business.name,
              path: `/directory/business/${business.slug}`,
            })),
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Directory", path: "/directory" },
          ]),
        ]}
      />
    </div>
  );
}
