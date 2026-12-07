import { NextResponse } from "next/server";

export async function GET() {
  const sheetUrl = process.env.GOOGLE_SHEET_CSV_URL;

  if (!sheetUrl) {
    return NextResponse.json({ csv: "" });
  }

  // El servidor descarga el CSV de forma oculta y lo cachea por 60 segundos
  const res = await fetch(sheetUrl, { next: { revalidate: 60 } });
  const csvText = await res.text();

  return NextResponse.json({ csv: csvText });
}