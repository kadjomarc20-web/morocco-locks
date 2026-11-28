import { ImageResponse } from "next/og";
import { salon } from "@/content/salon";

// Image d'aperçu (1200×630) quand le lien du site est partagé sur WhatsApp, Instagram, Facebook…
export const alt = `${salon.nom} — salon de tresses à ${salon.ville}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f6d6dc", padding: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", background: "#fffbfa", borderRadius: 40, padding: 64, color: "#2b1a20" }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: "#9e2a4b" }}>Salon de tresses · {salon.ville}</div>
          <div style={{ display: "flex", fontSize: 120, lineHeight: 1 }}>
            Morocco <span style={{ color: "#9e2a4b", marginLeft: 28, fontStyle: "italic" }}>Locks</span>
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#6b4e57" }}>Box braids · locks · twists · mèches et tissages, pour femmes et hommes</div>
        </div>
      </div>
    ),
    size,
  );
}
