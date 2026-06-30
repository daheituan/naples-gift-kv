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

  if (!expectedPassword) {
    return json(
      { redeemed: false, message: "服务器尚未设置核销密码" },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await context.request.json();
  } catch (error) {
    return json(
      { redeemed: false, message: "请求格式不正确" },
      { status: 400 }
    );
  }

  const typedPassword = String(body.password || "").trim();
  if (!typedPassword) {
    return json(
      { redeemed: false, message: "请先输入核销密码" },
      { status: 400 }
    );
  }

  if (typedPassword !== expectedPassword) {
    return json({ redeemed: false });
  }

  await context.env.NAPLES_KV.put(STATE_KEY, "true");
  return json({ redeemed: true });
}
