import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BusinessCard } from "@/components/business-card";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import {
  categories,
  categoryPath,
  directoryCheckedOnLabel,
  getBusinessesByCategory,
  getCategory,
} from "@/lib/directory";
import { breadcrumbList, categoryCollection } from "@/lib/schema";
import { alternatesFor, pageTitle, siteName } from "@/lib/site";

type CategoryRouteProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryRouteProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Category not found" };

  const path = categoryPath(category.slug);
  return {
    title: { absolute: pageTitle(category.title) },
    description: category.description,
    alternates: alternatesFor(path),
    openGraph: {
      title: `${category.title} · ${siteName}`,
      description: category.description,
      url: path,
    },
  };
}

export default async function CategoryPage({ params }: CategoryRouteProps) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const listings = getBusinessesByCategory(category.slug);

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">
          <Link href="/directory">Directory</Link>
          {" · SK9"}
        </p>
        <h1>{category.heading}</h1>
        {category.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          Checked on {directoryCheckedOnLabel}. {listings.length}{" "}
          {listings.length === 1 ? "listing" : "listings"} in this category.
        </p>
      </header>

      <ul className="directory-list">
        {listings.map((business) => (
          <li key={business.slug}>
            <BusinessCard business={business} />
          </li>
        ))}
      </ul>

      <section className="faq-block" aria-labelledby="category-faq-heading">
        <h2 id="category-faq-heading">Local questions</h2>
        {category.faqs.map((faq) => (
          <article key={faq.question} className="faq-item">
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </article>
        ))}
      </section>

      <p>
        <Link className="text-link" href="/directory">
          Back to the full directory
        </Link>
        {" · "}
        <Link className="text-link" href="/groups">
          Wilmslow Facebook groups
        </Link>
      </p>

      <NewsletterCta idPrefix={`category-${category.slug}`} />

      <JsonLd
        data={[
          categoryCollection(category, listings),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Directory", path: "/directory" },
            { name: category.name, path: categoryPath(category.slug) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: category.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ]}
      />
    </div>
  );
}
