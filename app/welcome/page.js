"use client";

import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div style={styles.wrap}>
      {/* 背景图层 */}
      <div style={styles.bg} />
      {/* 半透明遮罩：只盖背景，不影响文字 */}
      <div style={styles.overlay} />

      {/* 内容层 */}
      <div style={styles.content}>
        <div style={styles.title}>矛盾集</div>

        <div style={styles.text}>
          <div>你可以发布困惑，也可以浏览别人的讨论。</div>
          <div style={{ marginTop: 12 }}>
            · 点击「发布困惑」：写标题 + 内容，发布后会出现在讨论列表。
          </div>
          <div style={{ marginTop: 6 }}>
            · 点击「浏览讨论」：看看大家的帖子，并进入单个帖子页阅读。
          </div>
        </div>

        <button
          style={styles.btn}
          onClick={() => {
            localStorage.setItem("seenWelcome", "true");
            router.replace("/");
          }}
        >
          开始探索
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    position: "relative",
    minHeight: "100vh",
    width: "100%",
    overflow: "hidden",
  },
  bg: {
    position: "absolute",
    inset: 0,
    backgroundImage: "url(/welcome-bg.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    transform: "scale(1.02)",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.35) 60%, rgba(255,255,255,0.55) 100%)",
    // 你想更明显：把 0.55/0.35 调小，比如 0.35/0.2
  },
  content: {
    position: "relative",
    zIndex: 1,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    textAlign: "center",
    color: "#111",
  },
  title: {
    fontSize: "56px",
    fontWeight: 800,
    letterSpacing: "2px",
    marginBottom: "18px",
  },
  text: {
    maxWidth: 720,
    fontSize: "16px",
    lineHeight: 1.9,
    color: "#222",
    marginBottom: "22px",
    textShadow: "0 1px 12px rgba(255,255,255,0.35)",
  },
  btn: {
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "12px 18px",
    fontSize: 16,
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
  },
};