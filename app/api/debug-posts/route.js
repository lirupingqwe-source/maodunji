import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "posts.json");

export async function GET() {
  let raw = "";
  try {
    raw = fs.readFileSync(DATA_PATH, "utf8");
  } catch (e) {
    return Response.json({ error: "cannot read posts.json", detail: String(e) }, { status: 500 });
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    return Response.json({ error: "posts.json is not valid JSON", raw }, { status: 500 });
  }

  const posts = Array.isArray(data) ? data : [];
  const ids = posts.map((p) => ({
    id: String(p.id),
    len: String(p.id).length,
    title: p.title,
  }));

  return Response.json({
    dataPath: DATA_PATH,
    count: posts.length,
    ids,
  });
}
