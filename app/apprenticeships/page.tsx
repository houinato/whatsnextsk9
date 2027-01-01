import type { Metadata } from "next";
import Link from "next/link";
import { ApprenticeshipsBrowser } from "@/components/apprenticeships-browser";
import { EmployerCard } from "@/components/employer-card";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import {
  employerPath,
  employersCheckedOnLabel,
  listingEmployers,
  providersAndSchemes,
} from "@/lib/employers";
import { breadcrumbList, collectionPage } from "@/lib/schema";
import { alternatesFor, siteName } from "@/lib/site";

const title = "Apprenticeships & Work Experience in Wilmslow & SK9";
const description =
  "Find local apprenticeships and work experience for 14 to 18 year olds and school leavers in Wilmslow, Handforth, Alderley Edge and nearby Cheshire East towns.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${siteName}` },
  description,
  alternates: alternatesFor("/apprenticeships"),
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: "/apprenticeships",
  },
};

const faqs = [
  {
    question: "What age can I start an apprenticeship?",
    answer:
      "GOV.UK says that to start an apprenticeship in England you need to be 16 or over, living in England, and not in full-time education. You can apply while you are still at school, but you need to be 16 or over by the end of the summer holidays to start. Check the official guide: https://www.gov.uk/apprenticeships-guide",
  },
  {
    question: "Does What's Next SK9 arrange work experience?",
    answer:
      "No. This page lists local employers and organisations from public sources. Always apply through the organisation's own page, and speak to your school careers adviser.",
  },
  {
    question: "Why do some ages and dates say TBC?",
    answer:
      "TBC means the public page that was checked did not state that detail. What's Next SK9 does not invent ages, dates or contacts.",
  },
];

export default function ApprenticeshipsPage() {
  const employers = listingEmployers();
  const extras = providersAndSchemes();

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">Wilmslow · SK9</p>
        <h1>Apprenticeships and work experience in Wilmslow and SK9</h1>
        <p>
          Looking for an apprenticeship or work experience near Wilmslow? This page lists local employers and
          organisations that offer apprenticeships, work experience or both, from science and aviation to childcare,
          dental nursing and finance. Use the filters to find something that suits you, then follow the link to apply
          on the employer&apos;s own page or on Find an apprenticeship.
        </p>
        <p>
          Work experience and apprenticeships help young people see what working life is really like. Here you&apos;ll
          find local options for 14 to 18 year olds and school leavers, with the source for each one. Places and dates
          change, so please check the linked page and speak to your child&apos;s school careers adviser.
        </p>
        <p>
          Not sure where to start? Take the <Link href="/careers-quiz">careers-match quiz</Link> to see which local
          employers fit your interests and subjects. For work experience only, see the{" "}
          <Link href="/apprenticeships/work-experience">work experience list</Link>.
        </p>
        <p>
          Information checked on {employersCheckedOnLabel} from public sources. What&apos;s Next SK9 does not arrange
          placements. Always apply through the organisation&apos;s own page.
        </p>
      </header>

      <p className="checked-note">
        Live vacancies are labelled with their closing dates. Dates change, and some January 2027 deadlines are close.
        Re-check the linked page before you apply. Each card shows Last checked {employersCheckedOnLabel}.
      </p>

      <ApprenticeshipsBrowser employers={employers} />

      <section className="band" aria-labelledby="providers-heading">
        <div className="section-head">
          <h2 id="providers-heading">Where to find apprenticeships</h2>
        </div>
        <p>
          These training providers and schemes are not local employers of apprentices themselves. They are listed here
          so you can see where to look next.
        </p>
        <ul className="directory-list">
          {extras.map((employer) => (
            <li key={employer.id}>
              <EmployerCard employer={employer} heading="h3" />
            </li>
          ))}
        </ul>
      </section>

      <section className="band page-card" id="list-your-apprenticeship" aria-labelledby="list-heading">
        <h2 id="list-heading">List your apprenticeship or work experience</h2>
        <p>
          Does your business take on apprentices or offer work experience to local young people? List it free on
          What&apos;s Next SK9 and help SK9 students find their next step.
        </p>
        <p>
          A listing would only need business details: organisation name, town, sector, opportunity types, age range,
          how to apply and a public web link. It should not collect young people&apos;s details. There is no online
          form on this page yet. Use the Friday newsletter sign-up, or the contact note on the About page, if you want
          to suggest a listing.
        </p>
        <p className="card-action">
          <Link className="button button-inline" href="/#signup">
            List your apprenticeship or work experience (free)
          </Link>
        </p>
        <p>
          <Link className="text-link" href="/about#contact">
            Contact What&apos;s Next SK9
          </Link>
        </p>
      </section>

      <section className="faq-block" aria-labelledby="apprenticeships-faq-heading">
        <h2 id="apprenticeships-faq-heading">Questions about apprenticeships</h2>
        {faqs.map((faq) => (
          <article key={faq.question} className="faq-item">
            <h3>{faq.question}</h3>
            <p>
              {faq.question === "What age can I start an apprenticeship?" ? (
                <>
                  GOV.UK says that to start an apprenticeship in England you need to be 16 or over, living in England,
                  and not in full-time education. You can apply while you are still at school, but you need to be 16
                  or over by the end of the summer holidays to start. Check the{" "}
                  <a href="https://www.gov.uk/apprenticeships-guide" rel="noopener noreferrer">
                    official GOV.UK guide
                  </a>
                  .
                </>
              ) : (
                faq.answer
              )}
            </p>
          </article>
        ))}
      </section>

      <p>
        Also see the <Link href="/directory">local directory</Link> and{" "}
        <Link href="/groups">Wilmslow Facebook groups</Link>.
      </p>

      <NewsletterCta idPrefix="apprenticeships" />

      <JsonLd
        data={[
          collectionPage({
            path: "/apprenticeships",
            name: title,
            description,
            items: [...employers, ...extras].map((employer) => ({
              name: employer.organisation,
              path: employerPath(employer.id),
            })),
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Apprenticeships", path: "/apprenticeships" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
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
