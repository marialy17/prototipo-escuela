import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN!,
  apiVersion: "2024-10-31",
});

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {

    const { data } = await request.json();
    const { id } = await params;
    if (!data) {
      return NextResponse.json({ error: "data is required" }, { status: 400 });
    }

    const result = await client.patch(id).set({ data }).commit();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error updating table row:", error);
    return NextResponse.json({ error: "Failed to update row" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    await client.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting table row:", error);
    return NextResponse.json({ error: "Failed to delete row" }, { status: 500 });
  }
}