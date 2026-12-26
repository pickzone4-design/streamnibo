export default async (req) => {
  if (req.method !== "POST") return new Response("Not allowed", { status: 405 });
  const { q } = await req.json().catch(() => ({}));
  if (typeof q !== "string" || !q.trim() || q.length > 200) return new Response("Bad request", { status: 400 });
  const prompt = `Today is ${new Date().toDateString()}. Suggest up to 16 real movies, series, anime or cartoons matching this request, best first. Only include titles you are sure exist. Reply with only a JSON array of {"title":string,"year":number,"type":"movie" or "tv"}. Request: ${JSON.stringify(q)}`;
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": Netlify.env.get("GEMINI_KEY") },
    body: JSON.stringify({ generationConfig: { responseMimeType: "application/json" }, contents: [{ parts: [{ text: prompt }] }] }),
  });
  return new Response(await r.text(), { status: r.status, headers: { "content-type": "application/json" } });
};
export const config = { path: "/api/ai", rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] } };
