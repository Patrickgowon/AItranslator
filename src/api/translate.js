// api/translate.js
export default async function handler(req, res) {
    // CORS (allow your frontend to call this)
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  
    try {
      const base = process.env.LIBRETRANSLATE_BASE || "https://libretranslate.de";
      const { q = "", source = "auto", target = "en", format = "text" } = req.body || {};
  
      const params = new URLSearchParams();
      params.append("q", q);
      params.append("source", source);
      params.append("target", target);
      params.append("format", format);
  
      if (process.env.LIBRETRANSLATE_KEY) {
        params.append("api_key", process.env.LIBRETRANSLATE_KEY);
      }
  
      const r = await fetch(`${base}/translate`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
        body: params.toString(),
      });
  
      const data = await r.json();
      return res.status(r.status).json(data);
    } catch (err) {
      console.error("translate proxy error:", err);
      return res.status(500).json({ error: "Proxy error" });
    }
  }
  