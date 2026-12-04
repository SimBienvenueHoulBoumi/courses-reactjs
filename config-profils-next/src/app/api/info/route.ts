import { NextResponse } from "next/server";
import { loadConfig } from "@/lib/config";

/** Ne renvoie que la configuration publique : jamais de secret dans la réponse. */
export function GET() {
  const config = loadConfig(process.env);
  return NextResponse.json({ appName: config.appName, maxItemsPerPage: config.maxItemsPerPage });
}
