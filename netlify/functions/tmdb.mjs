export default async (req) => {
  const params = new URL(req.url).searchParams;
  const path = params.get("path") || "";
  const allowed = /^\/(search\/(multi|keyword)|discover\/(movie|tv)|watch\/providers\/regions|(movie|tv)\/\d+\/(watch\/providers|recommendations))$/;
  if (!allowed.test(path)) return new Response("Not allowed", { status: 400 });
  params.delete("path");
  params.set("api_key", Netlify.env.get("TMDB_KEY"));
  const r = await fetch(`https://api.themoviedb.org/3${path}?${params}`);
  return new Response(await r.text(), { status: r.status, headers: { "content-type": "application/json" } });
};
export const config = { path: "/api/tmdb" };
