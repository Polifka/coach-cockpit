import { NextResponse } from "next/server";
import { getCheckinsByKunde, getKksTestingsByKunde, getKunden } from "@/lib/airtable";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);

  const kunden = await getKunden();
  const kunde = kunden.find(
    (k) => k.name.toLowerCase() === decodedName.toLowerCase() ||
           k.name.toLowerCase().replace(/\s+/g, "-") === decodedName.toLowerCase()
  );

  if (!kunde) {
    return NextResponse.json({ error: "Kunde nicht gefunden" }, { status: 404 });
  }

  const checkins = await getCheckinsByKunde(kunde.name);
  const testings = await getKksTestingsByKunde(kunde.name);

  return NextResponse.json({
    kunde,
    checkins,
    testings,
  });
}
