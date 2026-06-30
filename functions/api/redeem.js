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

export async function onRequestPost(context) {
  const expectedPassword = context.env.REDEEM_PASSWORD;

  if (!context.env.NAPLES_KV) {
    return json(
      { redeemed: false, error: "MISSING_KV_BINDING" },
      { status: 500 }
    );
  }

  if (!expectedPassword) {
    return json(
      { redeemed: false, error: "MISSING_REDEEM_PASSWORD" },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await context.request.json();
  } catch (error) {
    return json(
      { redeemed: false, error: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const typedPassword = String(body.password || "").trim();
  if (!typedPassword) {
    return json(
      { redeemed: false, error: "EMPTY_PASSWORD" },
      { status: 400 }
    );
  }

  if (typedPassword !== expectedPassword) {
    return json({ redeemed: false });
  }

  await context.env.NAPLES_KV.put(STATE_KEY, "true");
  return json({ redeemed: true });
}
