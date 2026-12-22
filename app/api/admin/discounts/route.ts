import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { isDatabaseConfigured } from "@/lib/db";
import { jsonError, requireAdminApi } from "@/lib/admin-api";
import { firstZodError } from "@/lib/validation";
import { discountInputSchema } from "@/lib/discount-validation";
import {
  createDiscount,
  getDiscountProductRefs,
  listDiscounts,
  summarizeDiscounts,
  withComputed,
} from "@/lib/discounts-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  if (!isDatabaseConfigured()) return jsonError("La base de datos no está conectada.", 503);
  const [list, refs] = await Promise.all([listDiscounts(), getDiscountProductRefs()]);
  const now = new Date();
  const views = withComputed(list, refs, now);
  return NextResponse.json({ ok: true, discounts: views, summary: summarizeDiscounts(views, refs, list, now) });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  const parsed = discountInputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstZodError(parsed.error));
  const result = await createDiscount(parsed.data);
  if (!result.ok) return jsonError(result.error, result.status);
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  const [list, refs] = await Promise.all([listDiscounts(), getDiscountProductRefs()]);
  const now = new Date();
  const views = withComputed(list, refs, now);
  return NextResponse.json({
    ok: true,
    discount: views.find((d) => d.id === result.value.id) ?? null,
    discounts: views,
    summary: summarizeDiscounts(views, refs, list, now),
  });
}
