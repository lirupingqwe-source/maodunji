"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("seenWelcome") === "true";
    if (!seen) {
      router.replace("/welcome");
      return;
    }
    setReady(true);
  }, [router]);

  // 没判断完之前不渲染首页，避免“闪一下首页”
  if (!ready) return null;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
        background: "#f5f5f4",
      }}
    >
      <h1 style={{ fontSize: 48, marginBottom: 20 }}>矛盾集</h1>

      <p
        style={{
          maxWidth: 600,
          textAlign: "center",
          lineHeight: 1.6,
          color: "#444",
          marginBottom: 40,
        }}
      >
        把那些想不通的事情写下来，交给大家一起聊一聊。
      </p>

      <div style={{ display: "flex", gap: 20 }}>
        <Link href="/post" style={{ textDecoration: "none" }}>
          <button
            style={{
              padding: "12px 24px",
              background: "#111",
              color: "#fff",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
            }}
          >
            发布困惑
          </button>
        </Link>

        <Link href="/discuss" style={{ textDecoration: "none" }}>
          <button
            style={{
              padding: "12px 24px",
              borderRadius: 8,
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            浏览讨论
          </button>
        </Link>
      </div>
    </main>
  );
}