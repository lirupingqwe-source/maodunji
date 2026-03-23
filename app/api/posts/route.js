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

function writePosts(posts) {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(posts, null, 2), "utf8");
}

export async function GET() {
  const posts = readPosts().sort((a, b) => b.createdAt - a.createdAt);
  return Response.json({ posts });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const title = String(body.title || "").trim();
  const content = String(body.content || "").trim();

  if (!title || !content) {
    return new Response(JSON.stringify({ error: "标题和内容不能为空" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const posts = readPosts();
  const newPost = {
    id: crypto.randomUUID(),
    title,
    content,
    replies: 0,
    createdAt: Date.now(),
  };

  posts.push(newPost);
  writePosts(posts);

  return Response.json({ post: newPost });
}
