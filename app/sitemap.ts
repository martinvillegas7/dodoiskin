import { MetadataRoute } from "next";
import { getProducts } from "@/lib/store-data";
import {
  SITE_URL,
  productImageUrls,
  productLastModified,
  productUrl,
} from "@/lib/seo";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const latestProductUpdate = products.reduce<Date | null>((latest, product) => {
    const date = productLastModified(product);
    if (!date) return latest;
    return !latest || date > latest ? date : latest;
  }, null);

  const productPages = products.map((product) => {
    const lastModified = productLastModified(product);
    const images = productImageUrls(product);
    return {
      url: productUrl(product),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...(images.length > 0 ? { images } : {}),
    };
  });

  return [
    {
      url: SITE_URL,
      ...(latestProductUpdate ? { lastModified: latestProductUpdate } : {}),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productPages,
  ];
}
