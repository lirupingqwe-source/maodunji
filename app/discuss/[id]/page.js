"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DiscussDetailPage() {
  const pathname = usePathname();

  // 从 /discuss/<id> 里拿到 <id>
  const id = useMemo(() => {
    if (!pathname) return "";
    const parts = pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1] || "";
    // 防止有编码
    try {
      return decodeURIComponent(last);
    } catch {
      return last;
    }
  }, [pathname]);

  const apiUrl = id ? `/api/posts/${id}` : "/api/posts/undefined";
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      if (!id) {
        setPost(null);
        setLoading(false);
        return;
      }

      const res = await fetch(apiUrl, { cache: "no-store" });
      if (!res.ok) {
        setPost(null);
        setLoading(false);
        return;
      }

      const data = await res.json().catch(() => ({}));
      setPost(data.post || null);
      setLoading(false);
    }

    load();
  }, [id, apiUrl]);

  return (
    <main style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
      <div style={{ marginBottom: 16 }}>
        <Link href="/discuss" style={{ textDecoration: "none" }}>
          ← 返回讨论列表
        </Link>
      </div>

      {loading ? (
        <p style={{ color: "#666" }}>加载中...</p>
      ) : !post ? (
        <p style={{ color: "#c00" }}>帖子不存在或已被删除。</p>
      ) : (
        <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 16 }}>
          <h1 style={{ fontSize: 24, marginBottom: 8 }}>{post.title}</h1>
          <div style={{ color: "#666", marginBottom: 12 }}>
            {post.replies ?? 0} 条回复 · {new Date(post.createdAt).toLocaleString()}
          </div>
          <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{post.content}</div>
        </div>
      )}
    </main>
  );
}
