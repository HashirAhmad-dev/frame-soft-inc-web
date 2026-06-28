import { NextResponse } from "next/server";
import { getSupabaseServer } from "@/lib/supabase/server";
import { reviews as mockReviews } from "@/lib/data";
import type { Review } from "@/lib/types";

/** GET /api/reviews — list reviews (Supabase or mock fallback). */
export async function GET() {
  const supabase = getSupabaseServer();
  if (supabase) {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });
    return NextResponse.json({ reviews: data ?? mockReviews });
  }
  return NextResponse.json({ reviews: mockReviews });
}

/** POST /api/reviews — create a review with server-side validation. */
export async function POST(req: Request) {
  let body: Partial<Review>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const author = body.author?.trim();
  const company = body.company?.trim() ?? "";
  const role = body.role?.trim() ?? "";
  const reviewBody = body.body?.trim();
  const rating = Number(body.rating);

  if (!author) {
    return NextResponse.json({ error: "Name is required." }, { status: 422 });
  }
  if (!reviewBody || reviewBody.length < 10) {
    return NextResponse.json(
      { error: "Review must be at least 10 characters." },
      { status: 422 },
    );
  }
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "Rating must be between 1 and 5." },
      { status: 422 },
    );
  }

  const supabase = getSupabaseServer();
  if (supabase) {
    const { data, error } = await supabase
      .from("reviews")
      .insert({ author, company, role, body: reviewBody, rating })
      .select()
      .single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ review: data }, { status: 201 });
  }

  const review: Review = {
    id: crypto.randomUUID(),
    author,
    company,
    role,
    body: reviewBody,
    rating,
    created_at: new Date().toISOString(),
  };
  return NextResponse.json({ review }, { status: 201 });
}
