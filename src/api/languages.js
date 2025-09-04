// api/languages.js
export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  
    try {
      const base = process.env.LIBRETRANSLATE_BASE || "https://libretranslate.de";
      const r = await fetch(`${base}/languages`, {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      const data = await r.json();
      return res.status(r.status).json(data);
    } catch (err) {
      console.error("languages proxy error:", err);
      return res.status(500).json({ error: "Proxy error" });
    }
  }
  