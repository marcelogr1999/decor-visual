import { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { ALL_SERVICES_QUERY, HOMEPAGE_QUERY } from "@/sanity/lib/queries";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [homepage, services] = await Promise.all([
    client.fetch(HOMEPAGE_QUERY),
    client.fetch(ALL_SERVICES_QUERY),
  ]);

  const servicePages = services.map((service: { slug: string; _updatedAt?: string }) => ({
    url: `${SITE_URL}/servicos/${service.slug}`,
    ...(service._updatedAt && { lastModified: new Date(service._updatedAt) }),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      ...(homepage?._updatedAt && { lastModified: new Date(homepage._updatedAt) }),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...servicePages,
  ];
}
