"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function NavBar() {
  const pathname = usePathname();
  if (pathname === "/welcome") return null;
  const linkStyle = (href) => {
    const active =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(href + "/");

    return {
      padding: "8px 12px",
      borderRadius: 10,
      textDecoration: "none",
      border: "1px solid " + (active ? "#111" : "#ddd"),
      background: active ? "#111" : "#fff",
      color: active ? "#fff" : "#111",
      fontSize: 14,
      whiteSpace: "nowrap",
    };
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid #eee",
      }}
    >
      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <Link
          href="/"
          style={{
            textDecoration: "none",
            color: "#111",
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          矛盾集
        </Link>

        <nav style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link href="/" style={linkStyle("/")}>首页</Link>
          <Link href="/post" style={linkStyle("/post")}>发布困惑</Link>
          <Link href="/discuss" style={linkStyle("/discuss")}>浏览讨论</Link>
        </nav>
      </div>
    </header>
  );
}
