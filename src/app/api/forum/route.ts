import { NextResponse } from "next/server";
import { getSupabaseServer } from "@/lib/supabase/server";
import { forumCategories, forumThreads } from "@/lib/data";
import type { ForumThread } from "@/lib/types";

/**
 * GET /api/forum
 * Returns forum categories + threads. Falls back to mock data when Supabase
 * is not configured so the UI works during scaffolding.
 */
export async function GET() {
  const supabase = getSupabaseServer();

  if (supabase) {
    const [{ data: categories }, { data: threads }] = await Promise.all([
      supabase.from("categories").select("*").order("name"),
      supabase
        .from("threads")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    return NextResponse.json({
      categories: categories ?? forumCategories,
      threads: threads ?? forumThreads,
    });
  }

  return NextResponse.json({
    categories: forumCategories,
    threads: forumThreads,
  });
}

/**
 * POST /api/forum
 * Creates a thread. Validates input, inserts into Supabase when available,
 * otherwise echoes a mock thread so the optimistic UI works locally.
 */
export async function POST(req: Request) {
  let body: Partial<ForumThread>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const title = body.title?.trim();
  const category_id = body.category_id?.trim();
  const author = body.author?.trim() || "anonymous";
  const excerpt = body.excerpt?.trim() ?? "";

  if (!title || title.length < 4) {
    return NextResponse.json(
      { error: "Title must be at least 4 characters." },
      { status: 422 },
    );
  }
  if (!category_id) {
    return NextResponse.json(
      { error: "A category is required." },
      { status: 422 },
    );
  }

  const supabase = getSupabaseServer();
  if (supabase) {
    const { data, error } = await supabase
      .from("threads")
      .insert({ title, category_id, author, excerpt })
      .select()
      .single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ thread: data }, { status: 201 });
  }

  const thread: ForumThread = {
    id: crypto.randomUUID(),
    category_id,
    title,
    author,
    excerpt,
    replies: 0,
    created_at: new Date().toISOString(),
  };
  return NextResponse.json({ thread }, { status: 201 });
}
