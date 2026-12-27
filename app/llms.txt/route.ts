import { getProducts, getSiteContent } from "@/lib/store-data";
import { buildLlmsTxt } from "@/lib/seo";

export const revalidate = 60;

export async function GET() {
  const [products, content] = await Promise.all([getProducts(), getSiteContent()]);
  const body = buildLlmsTxt(content, products);

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
