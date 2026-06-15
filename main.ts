const port = Number(Deno.env.get("PORT") || 3000);
Deno.serve({ port }, () => new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } }));
