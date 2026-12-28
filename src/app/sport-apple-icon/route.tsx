import { ImageResponse } from "next/og";

export const runtime = "edge";

/** V-Line Sport home-screen icon: the mark on a white ground, 180×180 (iOS applies its own corner radius). */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF" }}>
        <svg width="132" height="132" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#0A5CFF" />
              <stop offset="1" stopColor="#2E8BFF" />
            </linearGradient>
          </defs>
          <path d="M3 5 L11 27 L21 5 L25 5 L15 28 L9 28 L1 6 Z" fill="url(#g)" />
          <circle cx="26" cy="22" r="3" fill="#FF5A1F" />
        </svg>
      </div>
    ),
    { width: 180, height: 180 }
  );
}
