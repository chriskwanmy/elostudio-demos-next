"use client";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    const t = setTimeout(() => {
      window.location.href = "https://elostudio.ca";
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      fontFamily: "system-ui, sans-serif",
      background: "#0a0a0a",
      color: "#fff",
      gap: "16px",
    }}>
      <p style={{ fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", margin: 0 }}>
        Elo Studio
      </p>
      <h1 style={{ fontSize: "clamp(20px, 4vw, 32px)", fontWeight: 500, margin: 0, textAlign: "center" }}>
        這個頁面不存在
      </h1>
      <p style={{ fontSize: "14px", color: "#555", margin: 0 }}>
        正在跳轉至 elostudio.ca…
      </p>
    </div>
  );
}
