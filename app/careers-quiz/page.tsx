import type { Metadata } from "next";
import Link from "next/link";
import { CareersQuiz } from "@/components/careers-quiz";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import { providersAndSchemes } from "@/lib/employers";
import { quiz } from "@/lib/quiz";
import { breadcrumbList } from "@/lib/schema";
import { absoluteUrl, alternatesFor, getSiteUrl, siteName } from "@/lib/site";

const title = "Careers Quiz for Young People in SK9";
const description =
  "A free careers-match quiz for young people in Wilmslow and SK9. Answer 9 questions and see local employers offering apprenticeships or work experience. No sign-up.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${siteName}` },
  description,
  alternates: alternatesFor("/careers-quiz"),
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: "/careers-quiz",
  },
};

export default function CareersQuizPage() {
  const extras = providersAndSchemes();

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">Wilmslow · SK9</p>
        <h1>Which local career could suit you? Take the SK9 careers quiz</h1>
        <p>
          Answer 9 quick questions about what you enjoy doing, your hobbies and what you study. We&apos;ll suggest
          your top three career areas and local employers offering apprenticeships or work experience. No sign-up, and
          we don&apos;t ask for your name or email.
        </p>
        <p>
          Prefer to browse first? See the{" "}
          <Link href="/apprenticeships">apprenticeships and work experience list</Link>.
        </p>
      </header>

      <CareersQuiz />

      <section className="band" aria-labelledby="quiz-providers-heading">
        <div className="section-head">
          <h2 id="quiz-providers-heading">{quiz.result_copy.next_steps_heading}</h2>
        </div>
        <p>
          Training providers and schemes are not matched as employers in the quiz. They can still help you find a
          route in.
        </p>
        <ul className="plain-list">
          {extras.map((employer) => (
            <li key={employer.id}>
              <strong>{employer.organisation}</strong>, {employer.town}. {employer.how_to_apply}{" "}
              <a href={employer.source_url} rel="noopener noreferrer">
                See details and apply
              </a>
            </li>
          ))}
        </ul>
      </section>

      <NewsletterCta idPrefix="careers-quiz" />

      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Careers quiz", path: "/careers-quiz" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: title,
            description,
            url: absoluteUrl("/careers-quiz"),
            inLanguage: "en-GB",
            isPartOf: { "@id": `${getSiteUrl()}/#website` },
          },
        ]}
      />
    </div>
  );
}
