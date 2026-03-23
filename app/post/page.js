"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("标题和内容不能为空");
      return;
    }

    setStatus("submitting");
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "提交失败");
      setStatus("error");
      return;
    }

    setTitle("");
    setContent("");
    setStatus("success");

    setTimeout(() => {
      router.push("/discuss");
    }, 300);
  }

  return (
    <main style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>发布困惑</h1>
      <p style={{ color: "#666", marginBottom: 18 }}>
        写下你的困惑。发布后会自动跳转到{" "}
        <Link href="/discuss">浏览讨论</Link>。
      </p>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="标题（例如：我总是在意别人的评价怎么办？）"
          style={{
            padding: "12px 14px",
            borderRadius: 10,
            border: "1px solid #ddd",
            fontSize: 16,
          }}
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="把你的困惑写下来..."
          rows={6}
          style={{
            padding: "12px 14px",
            borderRadius: 10,
            border: "1px solid #ddd",
            fontSize: 16,
            lineHeight: 1.6,
          }}
        />

        <button
          disabled={status === "submitting"}
          style={{
            padding: "12px 16px",
            borderRadius: 10,
            border: "none",
            background: "#111",
            color: "#fff",
            fontSize: 16,
            cursor: status === "submitting" ? "not-allowed" : "pointer",
            opacity: status === "submitting" ? 0.7 : 1,
          }}
        >
          {status === "submitting" ? "提交中..." : "发布"}
        </button>

        {error ? <div style={{ color: "#c00" }}>{error}</div> : null}
        {status === "success" ? (
          <div style={{ color: "#0a7" }}>发布成功，正在跳转…</div>
        ) : null}
      </form>
    </main>
  );
}
