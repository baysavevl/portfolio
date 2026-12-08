import {ImageResponse} from "next/og";
import {isLocale} from "@/i18n/locale";

export const alt = "Vincent Luu — Forward Deployed Engineer";
export const size = {width: 1200, height: 630};
export const contentType = "image/png";

export default async function OpenGraphImage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale: candidate} = await params;
  const locale = isLocale(candidate) ? candidate : "en";
  const localeLabel = locale === "vi" ? "TIẾNG VIỆT" : "ENGLISH";

  const headline =
    locale === "vi"
      ? ["Bài toán mơ hồ vào.", "Hệ thống AI chạy thật."]
      : ["Ambiguity in.", "Deployed AI systems out."];

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        width: "100%",
        height: "100%",
        padding: "72px 76px",
        overflow: "hidden",
        background: "#0b1220",
        color: "#eef3f8",
        fontFamily: "sans-serif"
      }}
    >
      {/* signal glow */}
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: -220,
          right: -160,
          width: 620,
          height: 620,
          borderRadius: 999,
          background: "radial-gradient(circle, rgba(91,140,255,0.28), rgba(91,140,255,0))"
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.04em"
        }}
      >
        <span>VINCENT LUU</span>
        <span style={{color: "#5b8cff"}}>/</span>
        <span style={{color: "#7e8ea4"}}>FORWARD DEPLOYED ENGINEER</span>
        <span style={{color: "#5b8cff"}}>/</span>
        <span style={{color: "#7e8ea4"}}>{localeLabel}</span>
      </div>

      <div style={{display: "flex", flexDirection: "column", gap: "22px"}}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 78,
            fontWeight: 750,
            letterSpacing: "-0.04em",
            lineHeight: 1.02
          }}
        >
          <div style={{display: "flex"}}>{headline[0]}</div>
          <div style={{display: "flex", color: "#e8b64c"}}>{headline[1]}</div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "10px",
            color: "#aebbcb",
            fontSize: 25
          }}
        >
          Distributed systems · Applied AI · Evals + guardrails · 30M+ DAU scale
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "#7e8ea4",
          fontSize: 22
        }}
      >
        <div
          style={{
            display: "flex",
            width: 12,
            height: 12,
            borderRadius: 999,
            background: "#e8b64c"
          }}
        />
        <span>Open to Forward Deployed roles · Ho Chi Minh City / remote</span>
      </div>
    </div>,
    size
  );
}
