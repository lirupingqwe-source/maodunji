"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DiscussPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/posts", { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    setPosts(Array.isArray(data.posts) ? data.posts : []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>浏览讨论</h1>
        <button
          onClick={load}
          style={{
            padding: "6px 10px",
            borderRadius: 10,
            border: "1px solid #ddd",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          刷新
        </button>
      </div>

      {loading ? (
        <p style={{ color: "#666" }}>加载中...</p>
      ) : posts.length === 0 ? (
        <p style={{ color: "#666" }}>
          还没有讨论。你可以先去 <Link href="/post">发布困惑</Link>。
        </p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {posts.map((p) => (
            <Link
              key={p.id}
              href={`/discuss/${p.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                style={{
                  border: "1px solid #eee",
                  borderRadius: 12,
                  padding: 16,
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 600 }}>{p.title}</div>
                <div style={{ marginTop: 8, color: "#666" }}>
                  {p.replies ?? 0} 条回复 ·{" "}
                  {new Date(p.createdAt).toLocaleString()}
                </div>
                <div style={{ marginTop: 10, color: "#333" }}>
                  {String(p.content).slice(0, 60)}
                  {String(p.content).length > 60 ? "…" : ""}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
