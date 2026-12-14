/* Black Standard Time birthday card as a PNG, made on the server so it can go in emails.
   /api/card?m=10&d=21&y=2025&u=Joy&f=story&e=2027&t=Grace%20Wales%20Bonner%20was...
   m,d   month and day the person picked      y   year of the moment
   u     unit: Art | Innovation | Culture | Joy
   f     story (1080x1920) or post (1080x1350)
   e     edition the painting comes from: 2027 or 2026
   t     the moment's text (cut to fit) */
import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const K = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
const UNITS = { Art: "#E0463C", Innovation: "#8FB8F0", Culture: "#3BA36E", Joy: "#E6B87B" };
const h = (type, style, ...children) => ({ type, props: { style, children: children.length === 1 ? children[0] : children } });
const img = (src, style) => ({ type: "img", props: { src, style } });

const f400 = fetch(new URL("./fonts/archivo-latin-400-normal.woff", import.meta.url)).then(r => r.arrayBuffer());
const f500 = fetch(new URL("./fonts/archivo-latin-500-normal.woff", import.meta.url)).then(r => r.arrayBuffer());

export default async function handler(req) {
  const q = new URL(req.url).searchParams, origin = new URL(req.url).origin;
  const m = Math.min(12, Math.max(1, parseInt(q.get("m")) || 1)), d = Math.min(31, Math.max(1, parseInt(q.get("d")) || 1));
  const y = (q.get("y") || "").replace(/\D/g, "").slice(0, 4);
  const u = UNITS[q.get("u")] ? q.get("u") : null;
  const post = q.get("f") === "post";
  const ed = q.get("e") === "2026" ? "art" : "art27";
  let t = (q.get("t") || "").replace(/\s+/g, " ").trim();
  if (t.length > 190) t = t.slice(0, 187).replace(/\s+\S*$/, "") + "…";
  const W = 1080, H = post ? 1350 : 1920, P = post ? 72 : 84, white = "#fff", grey = "#9A9A9E";
  const art = `${origin}/${ed}/${K[m - 1]}.jpg`;
  const label = h("div", { fontSize: post ? 22 : 24, letterSpacing: 4, color: u ? UNITS[u] : grey },
    u ? `MEASURED IN ${u.toUpperCase()}` : "MY DAY IN BLACK HISTORY");
  const foot = h("div", { position: "absolute", left: P, right: P, bottom: 44, display: "flex", flexDirection: "column", gap: 10 },
    h("div", { display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 3, color: "rgba(255,255,255,.42)" },
      h("div", {}, "@ONBLACKSTANDARDTIME"), h("div", {}, "BLACKSTANDARDTIME.COM")),
    h("div", { fontSize: 20, letterSpacing: 3, color: "rgba(255,255,255,.28)" }, "ART: FRITZ VON ERIC"));
  let body;
  if (!post) {
    const S = W - P * 2;
    body = h("div", { width: W, height: H, background: "#000", color: white, display: "flex", flexDirection: "column", padding: `110px ${P}px 0`, fontFamily: "Archivo", position: "relative" },
      h("div", { display: "flex", justifyContent: "space-between", alignItems: "flex-start", height: 150 },
        h("div", { display: "flex", flexDirection: "column", fontSize: 46, fontWeight: 500, lineHeight: 1.05 },
          h("div", {}, "BLACK"), h("div", {}, "STANDARD"), h("div", { paddingLeft: 90 }, "TIME")),
        label),
      img(art, { width: S, height: S, marginTop: 40, objectFit: "cover" }),
      h("div", { display: "flex", flexDirection: "column", marginTop: 34 },
        h("div", { fontSize: 44, fontWeight: 500 }, MONTHS[m - 1].toUpperCase()),
        h("div", { display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "2px solid #fff", paddingBottom: 18 },
          h("div", { fontSize: 220, fontWeight: 500, lineHeight: .9, letterSpacing: -10, marginLeft: -8 }, String(d)),
          h("div", { fontSize: 44, fontWeight: 500 }, y)),
        h("div", { fontSize: 40, lineHeight: 1.35, marginTop: 26, display: "flex" }, t)),
      foot);
  } else {
    const S = 640;
    body = h("div", { width: W, height: H, background: "#000", color: white, display: "flex", flexDirection: "column", padding: `80px ${P}px 0`, fontFamily: "Archivo", position: "relative" },
      h("div", { display: "flex", justifyContent: "space-between", alignItems: "center" },
        h("div", { fontSize: 38, fontWeight: 500 }, "BLACK STANDARD TIME"), label),
      h("div", { display: "flex", marginTop: 40, gap: 40 },
        img(art, { width: S, height: S, objectFit: "cover" }),
        h("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", height: S },
          h("div", { display: "flex", flexDirection: "column" },
            h("div", { fontSize: 36, fontWeight: 500 }, MONTHS[m - 1].toUpperCase()),
            h("div", { fontSize: d > 9 ? 180 : 210, fontWeight: 500, lineHeight: 1, letterSpacing: -10, marginLeft: -6 }, String(d))),
          h("div", { fontSize: 36, fontWeight: 500 }, y))),
      h("div", { borderTop: "2px solid #fff", marginTop: 44, paddingTop: 30, fontSize: 38, lineHeight: 1.32, display: "flex" }, t),
      foot);
  }
  return new ImageResponse(body, {
    width: W, height: H,
    fonts: [{ name: "Archivo", data: await f400, weight: 400 }, { name: "Archivo", data: await f500, weight: 500 }],
    headers: { "Cache-Control": "public, max-age=31536000, immutable" }
  });
}
