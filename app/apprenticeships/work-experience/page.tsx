import type { Metadata } from "next";
import Link from "next/link";
import { ApprenticeshipsBrowser } from "@/components/apprenticeships-browser";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import {
  employerPath,
  employersCheckedOnLabel,
  listingEmployers,
  offersWorkExperience,
} from "@/lib/employers";
import { breadcrumbList, collectionPage } from "@/lib/schema";
import { alternatesFor, siteName } from "@/lib/site";

const title = "Work experience in Wilmslow & SK9";
const description =
  "Local work experience options for Year 10, Year 12 and other young people near Wilmslow, Handforth, Alderley Edge and Cheshire East.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${siteName}` },
  description,
  alternates: alternatesFor("/apprenticeships/work-experience"),
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: "/apprenticeships/work-experience",
  },
};

export default function WorkExperiencePage() {
  const employers = listingEmployers().filter(offersWorkExperience);

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">
          <Link href="/apprenticeships">Apprenticeships</Link>
          {" · SK9"}
        </p>
        <h1>Work experience near Wilmslow</h1>
        <p>
          This view lists local employers that offer work experience, including those that also take apprentices. It
          is a starting list for Year 10 and Year 12 students, and for school leavers looking at a short placement.
        </p>
        <p>
          Places and dates change. Check the linked page, and speak to your school careers adviser. Information
          checked on {employersCheckedOnLabel}.
        </p>
        <p>
          Not sure where to start? Take the <Link href="/careers-quiz">careers-match quiz</Link>, or browse{" "}
          <Link href="/apprenticeships">all apprenticeships and work experience</Link>.
        </p>
      </header>

      <ApprenticeshipsBrowser employers={employers} initialOpportunity="work_experience_only" />

      <NewsletterCta idPrefix="work-experience" />

      <JsonLd
        data={[
          collectionPage({
            path: "/apprenticeships/work-experience",
            name: title,
            description,
            items: employers.map((employer) => ({
              name: employer.organisation,
              path: employerPath(employer.id),
            })),
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Apprenticeships", path: "/apprenticeships" },
            { name: "Work experience", path: "/apprenticeships/work-experience" },
          ]),
        ]}
      />
    </div>
  );
}
