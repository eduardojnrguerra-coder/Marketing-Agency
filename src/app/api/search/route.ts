import { NextResponse } from "next/server";
import { universalSearch } from "@/lib/search";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";

  return NextResponse.json({
    query,
    results: universalSearch(query)
  });
}

