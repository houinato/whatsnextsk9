import type { MetadataRoute } from "next";
import { businesses, businessPath, categories, categoryPath, directoryCheckedOn } from "@/lib/directory";
import { employerPath, employers, employersCheckedOn } from "@/lib/employers";
import { groupsCheckedOn } from "@/lib/groups";
import { getIssues } from "@/lib/issues";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const issues = getIssues();
  const latest = issues[0]?.date;

  return [
    {
      url: absoluteUrl("/"),
      ...(latest ? { lastModified: latest } : {}),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/issues"),
      ...(latest ? { lastModified: latest } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/directory"),
      lastModified: directoryCheckedOn,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/groups"),
      lastModified: groupsCheckedOn,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/apprenticeships"),
      lastModified: employersCheckedOn,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/apprenticeships/work-experience"),
      lastModified: employersCheckedOn,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/careers-quiz"),
      lastModified: employersCheckedOn,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/privacy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...categories.map((category) => ({
      url: absoluteUrl(categoryPath(category.slug)),
      lastModified: directoryCheckedOn,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...businesses.map((business) => ({
      url: absoluteUrl(businessPath(business.slug)),
      lastModified: directoryCheckedOn,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...employers.map((employer) => ({
      url: absoluteUrl(employerPath(employer.id)),
      lastModified: employersCheckedOn,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...issues.map((issue) => ({
      url: absoluteUrl(`/issues/${issue.slug}`),
      lastModified: issue.date,
      changeFrequency: "never" as const,
      priority: 0.7,
    })),
  ];
}
