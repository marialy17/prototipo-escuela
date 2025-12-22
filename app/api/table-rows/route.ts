import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN!,
  apiVersion: "2024-10-31",
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tableId = searchParams.get("tableId");

  if (!tableId) {
    return NextResponse.json({ error: "tableId is required" }, { status: 400 });
  }

  try {
    const rows = await client.fetch(`*[_type == "tableRow" && tableId == $tableId]`, { tableId });
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching table rows:", error);
    return NextResponse.json({ error: "Failed to fetch rows" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { tableId, data } = await request.json();

    if (!tableId || !data) {
      return NextResponse.json({ error: "tableId and data are required" }, { status: 400 });
    }
    const doc = {
      _type: "tableRow",
      tableId,
      data,
    };

    const result = await client.create(doc);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error creating table row:", error);
    return NextResponse.json({ error: "Failed to create row" }, { status: 500 });
  }
}
