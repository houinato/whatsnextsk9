import { absoluteUrl, getSiteUrl, pitch, siteName } from "@/lib/site";
import type { DirectoryBusiness, DirectoryCategory } from "@/lib/directory";
import { businessPath, categoryPath, getBusinessGroups } from "@/lib/directory";
import type { FacebookGroup, LocalEvent } from "@/lib/groups";

export function websiteGraph() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: siteName,
        url,
        description: pitch,
        inLanguage: "en-GB",
        publisher: { "@id": `${url}/#organisation` },
      },
      {
        "@type": "Blog",
        "@id": `${url}/#blog`,
        name: siteName,
        url: absoluteUrl("/issues"),
        description: pitch,
        inLanguage: "en-GB",
        publisher: { "@id": `${url}/#organisation` },
      },
      {
        "@type": "Organization",
        "@id": `${url}/#organisation`,
        name: siteName,
        url,
        description:
          "Independent Friday newsletter and local guide for families in Wilmslow, Handforth, Alderley Edge and Styal.",
      },
    ],
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function collectionPage(options: {
  path: string;
  name: string;
  description: string;
  items: { name: string; path?: string; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
    inLanguage: "en-GB",
    isPartOf: { "@id": `${getSiteUrl()}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: options.items.length,
      itemListElement: options.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url ?? absoluteUrl(item.path ?? options.path),
      })),
    },
  };
}

export function localBusinessJsonLd(business: DirectoryBusiness, category: DirectoryCategory) {
  const groups = getBusinessGroups(business);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": business.schemaType ?? "LocalBusiness",
    name: business.name,
    description: business.offer,
    url: absoluteUrl(businessPath(business.slug)),
    additionalType: category.name,
  };

  if (business.area) {
    data.areaServed = business.area;
  }
  if (business.phone) {
    data.telephone = business.phone;
  }
  const sameAs = [...(business.websites ?? []), ...(business.website ? [business.website] : [])];
  const uniqueSameAs = [...new Set(sameAs)];
  if (uniqueSameAs.length === 1) {
    data.sameAs = uniqueSameAs[0];
  } else if (uniqueSameAs.length > 1) {
    data.sameAs = uniqueSameAs;
  }
  if (groups.length > 0) {
    data.subjectOf = groups.map((group) => ({
      "@type": "WebPage",
      name: group.name,
      url: group.url,
    }));
  }

  return data;
}

export function eventJsonLd(event: LocalEvent, group?: FacebookGroup) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    startDate: event.startDate,
    description: event.summary,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
  };
  if (event.location) {
    data.location = {
      "@type": "Place",
      name: event.location,
    };
  }
  if (group) {
    data.organizer = {
      "@type": "Organization",
      name: group.name,
      url: group.url,
    };
  }
  return data;
}

export function categoryCollection(category: DirectoryCategory, businesses: DirectoryBusiness[]) {
  return collectionPage({
    path: categoryPath(category.slug),
    name: category.heading,
    description: category.description,
    items: businesses.map((business) => ({
      name: business.name,
      path: businessPath(business.slug),
    })),
  });
}
