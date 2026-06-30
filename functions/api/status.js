const STATE_KEY = "naples-gift-redeemed";

function json(data, init = {}) {
  return Response.json(data, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...(init.headers || {})
    }
  });
}

export async function onRequestGet(context) {
  if (!context.env.NAPLES_KV) {
    return json(
      { redeemed: false, error: "MISSING_KV_BINDING" },
      { status: 500 }
    );
  }

  const redeemed = await context.env.NAPLES_KV.get(STATE_KEY);

  return json({
    redeemed: redeemed === "true"
  });
}
