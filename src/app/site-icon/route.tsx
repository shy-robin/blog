import { ImageResponse } from "next/og";
import { getProfile } from "@/sanity/portfolio";
import { imageUrl } from "@/sanity/images";
import { displayProfile } from "@/lib/portfolio";

export const revalidate = 60;

export async function GET() {
  const profile = displayProfile(await getProfile().catch(() => null));
  const url = imageUrl(profile.avatar, 128);
  const response = url
    ? await fetch(url, { next: { revalidate: 60 } }).catch(() => null)
    : null;
  if (response?.ok) {
    return new Response(response.body, {
      headers: {
        "content-type": response.headers.get("content-type") || "image/png",
        "cache-control": "public, max-age=0, s-maxage=60",
      },
    });
  }
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#2f63cb",
        color: "#ffffff",
        fontSize: 36,
      }}
    >
      {profile.name.slice(0, 1).toUpperCase()}
    </div>,
    { width: 64, height: 64 },
  );
}
