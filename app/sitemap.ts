import { MetadataRoute } from "next";
import { getProducts } from "@/lib/store-data";
import { SITE_URL, productUrl } from "@/lib/seo";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const latestProductUpdate = products.reduce<Date | null>((latest, product) => {
    if (!product.updatedAt) return latest;
    const date = new Date(product.updatedAt);
    if (Number.isNaN(date.getTime())) return latest;
    return !latest || date > latest ? date : latest;
  }, null);

  const productPages = products.map((product) => ({
    url: productUrl(product),
    lastModified: product.updatedAt ? new Date(product.updatedAt) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: latestProductUpdate ?? new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productPages,
  ];
}
