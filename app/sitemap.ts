import { MetadataRoute } from "next";
import { getProducts } from "@/lib/store-data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.dodoiskin.com";
  const products = await getProducts();

  const productPages = products.map((product) => ({
    url: `${baseUrl}/productos/${product.id}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productPages,
  ];
}
