import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "posts.json");

function readPosts() {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function GET(_request, ctx) {
  // 在某些 Next 版本里 ctx.params 需要 await
  const params = await ctx.params;
  const id = params?.id;

  const posts = readPosts();
  const post = posts.find((p) => String(p.id) === String(id));

  if (!post) {
    return new Response(JSON.stringify({ error: "not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return Response.json({ post });
}
