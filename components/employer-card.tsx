import Link from "next/link";
import { VacancyStatus } from "@/components/vacancy-status";
import {
  categoryLabel,
  employerPath,
  employersCheckedOnShort,
  listingTypeLabel,
  type Employer,
} from "@/lib/employers";

export function EmployerCard({
  employer,
  heading = "h2",
}: {
  employer: Employer;
  heading?: "h2" | "h3";
}) {
  const Heading = heading;

  return (
    <article className="directory-card employer-card">
      <p className="kicker">
        {listingTypeLabel(employer.listing_type)} · {categoryLabel(employer.category)}
      </p>
      <Heading>
        <Link href={employerPath(employer.id)}>{employer.organisation}</Link>
      </Heading>
      <p className="muted">{employer.town}</p>
      <p>
        <strong>Opportunity types:</strong> {employer.opportunity_types.join(", ")}
      </p>
      <p>
        <strong>Minimum age:</strong> {employer.minimum_age}
      </p>
      <p>
        <strong>Example roles:</strong> {employer.example_roles.join("; ")}
      </p>
      <VacancyStatus employer={employer} />
      <p>
        <strong>Closing date / notes:</strong> {employer.notes}
      </p>
      <p>
        <strong>How to apply:</strong> {employer.how_to_apply}
      </p>
      <p className="card-action">
        <a className="text-link" href={employer.source_url} rel="noopener noreferrer">
          How to apply
        </a>
        {" · "}
        <Link className="text-link" href={employerPath(employer.id)}>
          View listing
        </Link>
      </p>
      <p className="muted">Last checked {employersCheckedOnShort}</p>
    </article>
  );
}
