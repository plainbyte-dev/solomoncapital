import { getRates } from "@/lib/rates";

export async function GET() {
  const data = await getRates();
  if (!data) return Response.json({ error: "Rates are temporarily unavailable." }, { status: 503 });
  return Response.json(data);
}
