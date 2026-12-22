import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { jsonError, requireAdminApi } from "@/lib/admin-api";
import { firstZodError } from "@/lib/validation";
import { discountPatchSchema } from "@/lib/discount-validation";
import {
  deleteDiscount,
  getDiscountProductRefs,
  listDiscounts,
  summarizeDiscounts,
  updateDiscount,
  withComputed,
} from "@/lib/discounts-data";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

function parseId(raw: string): number | null {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

async function listPayload() {
  const [list, refs] = await Promise.all([listDiscounts(), getDiscountProductRefs()]);
  const now = new Date();
  const views = withComputed(list, refs, now);
  return { discounts: views, summary: summarizeDiscounts(views, refs, list, now) };
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  const id = parseId((await params).id);
  if (!id) return jsonError("Descuento inválido");
  const parsed = discountPatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(firstZodError(parsed.error));
  const result = await updateDiscount(id, parsed.data);
  if (!result.ok) return jsonError(result.error, result.status);
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  const payload = await listPayload();
  return NextResponse.json({
    ok: true,
    discount: payload.discounts.find((d) => d.id === id) ?? null,
    ...payload,
  });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  const id = parseId((await params).id);
  if (!id) return jsonError("Descuento inválido");
  const result = await deleteDiscount(id);
  if (!result.ok) return jsonError(result.error, result.status);
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  return NextResponse.json({ ok: true, id, ...(await listPayload()) });
}
