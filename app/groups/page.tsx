import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { NewsletterCta } from "@/components/newsletter-cta";
import {
  communityPosters,
  getGroup,
  groupsCheckedOnLabel,
  privateGroups,
  publicGroups,
  scannedEvents,
} from "@/lib/groups";
import { breadcrumbList, collectionPage, eventJsonLd } from "@/lib/schema";
import { alternatesFor, siteName } from "@/lib/site";

const title = "Wilmslow Facebook Groups Guide";
const description =
  "A guide to 10 public Wilmslow-area Facebook groups, with member counts, posting rules such as Wilmslow Hub's Wednesday 10pm slot, and four private local groups.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/groups"),
  openGraph: {
    title: `${title} · ${siteName}`,
    description,
    url: "/groups",
  },
};

export default function GroupsPage() {
  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="kicker">Wilmslow · SK9</p>
        <h1>Local Facebook groups</h1>
        <p>
          Ten public groups used around Wilmslow, checked on {groupsCheckedOnLabel}. Member counts and rules are
          those visible on that day. Facebook changes quickly, so open the group before you post.
        </p>
        <p>
          Businesses seen posting in these groups are listed in the <Link href="/directory">local directory</Link>.
          Community and civic posters are named below rather than as commercial listings. For apprenticeships and work
          experience, see the <Link href="/apprenticeships">local list</Link> or take the{" "}
          <Link href="/careers-quiz">careers quiz</Link>.
        </p>
      </header>

      <section className="band" aria-labelledby="public-groups-heading">
        <div className="section-head">
          <h2 id="public-groups-heading">Public groups</h2>
        </div>
        <ul className="group-list">
          {publicGroups.map((group) => (
            <li key={group.slug}>
              <article className="page-card group-card">
                <p className="kicker">Public · {group.membersLabel} members</p>
                <h3>
                  <a href={group.url} rel="noopener noreferrer">
                    {group.name}
                  </a>
                </h3>
                <p>{group.summary}</p>
                {group.activity ? <p className="muted">Activity noted: {group.activity}.</p> : null}
                {group.notes ? <p className="muted">{group.notes}</p> : null}
                {group.postingRules.length > 0 ? (
                  <>
                    <p className="highlights-label">Posting rules noted</p>
                    <ul>
                      {group.postingRules.map((rule) => (
                        <li key={rule}>{rule}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="muted">No extra posting rules were recorded in this scan.</p>
                )}
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="private-groups-heading">
        <div className="section-head">
          <h2 id="private-groups-heading">Private local groups</h2>
        </div>
        <p className="page-intro">
          These four private groups were found in search. They were not joined for this scan, so their posting rules
          were not read.
        </p>
        <ul className="group-list">
          {privateGroups.map((group) => (
            <li key={group.slug}>
              <article className="page-card group-card">
                <p className="kicker">Private · {group.membersLabel} members</p>
                <h3>
                  <a href={group.url} rel="noopener noreferrer">
                    {group.name}
                  </a>
                </h3>
                <p>{group.summary}</p>
                {group.activity ? <p className="muted">Activity noted: {group.activity}.</p> : null}
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="community-heading">
        <div className="section-head">
          <h2 id="community-heading">Community and civic posters</h2>
        </div>
        <p>
          These names posted in the same groups. They are kept here rather than in the commercial directory.
        </p>
        <ul className="plain-list">
          {communityPosters.map((poster) => (
            <li key={poster.name}>
              <strong>{poster.name}.</strong> {poster.summary}{" "}
              {poster.groups
                .map((slug) => getGroup(slug)?.name)
                .filter(Boolean)
                .join(" · ")}
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="events-heading">
        <div className="section-head">
          <h2 id="events-heading">Dated events noted in the scan</h2>
        </div>
        <p>
          These dates were visible on {groupsCheckedOnLabel}. Start times were not shown unless stated. Check the
          organiser before you travel.
        </p>
        <ul className="plain-list">
          {scannedEvents.map((event) => (
            <li key={`${event.name}-${event.startDate}`}>
              <strong>{event.name}</strong>
              {` · ${event.startDate}`}
              {event.location ? ` · ${event.location}` : ""}
              {`. ${event.summary}`}
            </li>
          ))}
        </ul>
      </section>

      <NewsletterCta idPrefix="groups" />

      <JsonLd
        data={[
          collectionPage({
            path: "/groups",
            name: title,
            description,
            items: publicGroups.map((group) => ({
              name: group.name,
              url: group.url,
            })),
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Local Groups", path: "/groups" },
          ]),
          ...scannedEvents.map((event) => eventJsonLd(event, getGroup(event.sourceGroup))),
        ]}
      />
    </div>
  );
}
