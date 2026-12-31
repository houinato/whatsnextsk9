import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import { VacancyStatus } from "@/components/vacancy-status";
import {
  categoryLabel,
  employerPath,
  employers,
  employersCheckedOnLabel,
  getEmployer,
  listingTypeLabel,
} from "@/lib/employers";
import { breadcrumbList } from "@/lib/schema";
import { alternatesFor, pageTitle, siteName } from "@/lib/site";

type EmployerRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return employers.map((employer) => ({ slug: employer.id }));
}

export async function generateMetadata({ params }: EmployerRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const employer = getEmployer(slug);
  if (!employer) return { title: "Listing not found" };

  const path = employerPath(employer.id);
  const title = `${employer.organisation}: apprenticeships and work experience`;
  const description = `${employer.organisation} in ${employer.town}. ${employer.opportunity_types.join(", ")}. Checked on ${employersCheckedOnLabel}.`;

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

export default async function EmployerPage({ params }: EmployerRouteProps) {
  const { slug } = await params;
  const employer = getEmployer(slug);
  if (!employer) notFound();

  return (
    <article className="wrap issue-layout">
      <header className="page-intro">
        <p className="kicker">
          <Link href="/apprenticeships">Apprenticeships</Link>
          {" · "}
          {listingTypeLabel(employer.listing_type)}
        </p>
        <h1>{employer.organisation}</h1>
        <p>
          {employer.town} · {employer.sector}
        </p>
      </header>

      <div className="page-card">
        <h2>Opportunity details</h2>
        <p>
          <strong>Opportunity types:</strong> {employer.opportunity_types.join(", ")} ({categoryLabel(employer.category)})
        </p>
        <p>
          <strong>Minimum age:</strong> {employer.minimum_age}
        </p>
        <p>
          <strong>Example roles:</strong> {employer.example_roles.join("; ")}
        </p>
        <p>
          <strong>Area:</strong> {employer.area_group} ({employer.postcode_area})
        </p>
        <VacancyStatus employer={employer} />
        <p>
          <strong>Closing date / notes:</strong> {employer.notes}
        </p>
        <p>
          <strong>How to apply:</strong> {employer.how_to_apply}
        </p>
        <p>
          <a className="text-link" href={employer.source_url} rel="noopener noreferrer">
            How to apply
          </a>
        </p>
        {employer.extra_sources.length > 0 ? (
          <>
            <p>
              <strong>Other public sources:</strong>
            </p>
            <ul>
              {employer.extra_sources.map((source) => (
                <li key={source}>
                  <a href={source} rel="noopener noreferrer">
                    {source.replace(/^https:\/\//, "")}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <p className="muted">Last checked {employersCheckedOnLabel}. What&apos;s Next SK9 does not arrange placements.</p>
      </div>

      <p>
        <Link className="text-link" href="/apprenticeships">
          Back to the apprenticeships list
        </Link>
        {" · "}
        <Link className="text-link" href="/careers-quiz">
          Take the careers quiz
        </Link>
      </p>

      <NewsletterCta idPrefix={`employer-${employer.id}`} />

      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Apprenticeships", path: "/apprenticeships" },
            { name: employer.organisation, path: employerPath(employer.id) },
          ]),
        ]}
      />
    </article>
  );
}
