import { NextResponse } from "next/server";

export function GET() {
  const databaseConfigured = Boolean(process.env.DATABASE_URL);
  return NextResponse.json({
    status: "ok",
    service: "archivara",
    catalogue: databaseConfigured ? "database_configured" : "preview_mode",
    note: databaseConfigured
      ? "Database credentials are present; connection health is verified during catalogue queries."
      : "The site is serving its preview catalogue. Configure DATABASE_URL to enable persistent publishing and catalogue records.",
  });
}
