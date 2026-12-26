// QD_KSM API — Cloudflare Worker + D1
const CORS = {
  "Access-Control-Allow-Origin": "https://thienmai67.github.io",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function normalizeName(s) {
  return String(s || "").normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
}

async function signToken(env, memberId, isAdmin) {
  const payload = btoa(JSON.stringify({ sub: memberId, admin: isAdmin, exp: Date.now() + 7 * 864e5 }));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.JWT_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const sigHex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return payload + "." + sigHex;
}

async function verifyToken(env, request) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "");
  const [payload, sigHex] = token.split(".");
  if (!payload || !sigHex) return null;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.JWT_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const expect = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (expect !== sigHex) return null;
  const data = JSON.parse(atob(payload));
  if (data.exp < Date.now()) return null;
  return data;
}

function publicMember(m) {
  return {
    id: m.id, displayName: m.display_name, greeting: m.greeting,
    color: m.color, avatar: m.avatar, isAdmin: !!m.is_admin,
    giftsReceived: m.gifts_received, heartsReceived: m.hearts_received,
    gameScore: m.game_score,
    score: m.game_score + m.gifts_received * 10 + m.hearts_received * 5,
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });

    if (path === "/api/health") {
      const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM members").first();
      return json({ ok: true, db: true, members: row.n, time: new Date().toISOString() });
    }

    if (path === "/api/members" && request.method === "GET") {
      const { results } = await env.DB.prepare(
        "SELECT * FROM members WHERE is_active = 1 ORDER BY created_at"
      ).all();
      return json({ members: results.map(publicMember) });
    }

    if (path === "/api/login" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const nameHash = await sha256(normalizeName(body.name));
      const member = await env.DB.prepare(
        "SELECT * FROM members WHERE name_hash = ? AND is_active = 1"
      ).bind(nameHash).first();
      if (!member) return json({ error: "Tên chưa đúng, thử lại nhé" }, 401);
      if (member.pass_hash) {
        const passHash = await sha256(String(body.password || ""));
        if (passHash !== member.pass_hash) {
          return json({ error: "Sai mật khẩu", needPassword: true }, 401);
        }
      }
      const token = await signToken(env, member.id, !!member.is_admin);
      return json({ token, member: publicMember(member), hasPassword: !!member.pass_hash });
    }

    const auth = await verifyToken(env, request);
    if (!auth) return json({ error: "Chưa đăng nhập" }, 401);
    const me = auth.sub;

    if (path === "/api/me/password" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const passHash = body.password ? await sha256(String(body.password)) : null;
      await env.DB.prepare("UPDATE members SET pass_hash = ? WHERE id = ?").bind(passHash, me).run();
      return json({ ok: true });
    }

    if (path === "/api/friends" && request.method === "GET") {
      const { results } = await env.DB.prepare(
        "SELECT * FROM friendships WHERE member_a = ? OR member_b = ?"
      ).bind(me, me).all();
      return json({ friendships: results });
    }

    if (path === "/api/friends/request" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      if (!body.to || body.to === me) return json({ error: "Người nhận không hợp lệ" }, 400);
      await env.DB.prepare(
        "INSERT OR IGNORE INTO friendships (member_a, member_b, status) VALUES (?, ?, 'pending')"
      ).bind(me, body.to).run();
      return json({ ok: true });
    }

    if (path === "/api/friends/accept" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      await env.DB.prepare(
        "UPDATE friendships SET status = 'accepted' WHERE member_a = ? AND member_b = ?"
      ).bind(body.from, me).run();
      return json({ ok: true });
    }

    if (path === "/api/gifts" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const kind = body.kind === "heart" ? "heart" : "gift";
      if (!body.to || body.to === me) return json({ error: "Người nhận không hợp lệ" }, 400);
      const today = new Date().toISOString().slice(0, 10);
      const dup = await env.DB.prepare(
        "SELECT id FROM gifts WHERE from_member = ? AND to_member = ? AND kind = ? AND date(created_at) = ?"
      ).bind(me, body.to, kind, today).first();
      if (dup) return json({ error: "Hôm nay đã tặng người này rồi" }, 409);
      await env.DB.batch([
        env.DB.prepare("INSERT INTO gifts (from_member, to_member, kind, message) VALUES (?, ?, ?, ?)")
          .bind(me, body.to, kind, String(body.message || "")),
        env.DB.prepare(kind === "heart"
          ? "UPDATE members SET hearts_received = hearts_received + 1 WHERE id = ?"
          : "UPDATE members SET gifts_received = gifts_received + 1 WHERE id = ?").bind(body.to),
      ]);
      return json({ ok: true });
    }

    if (path === "/api/game/score" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const points = Math.max(0, Math.min(1000, Number(body.points) || 0));
      await env.DB.prepare("UPDATE members SET game_score = game_score + ? WHERE id = ?")
        .bind(points, me).run();
      return json({ ok: true });
    }

    if (path.startsWith("/api/admin/")) {
      if (!auth.admin) return json({ error: "Chỉ Admin" }, 403);
      if (path === "/api/admin/members" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        const id = "m" + Date.now().toString(36);
        const nameHash = await sha256(normalizeName(body.name));
        await env.DB.prepare(
          "INSERT INTO members (id, name_hash, display_name, greeting, color) VALUES (?, ?, ?, ?, ?)"
        ).bind(id, nameHash, String(body.displayName || ""), String(body.greeting || ""), String(body.color || "#4da3ff")).run();
        return json({ ok: true, id });
      }
      if (path === "/api/admin/members/toggle" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        await env.DB.prepare("UPDATE members SET is_active = 1 - is_active WHERE id = ?").bind(body.id).run();
        return json({ ok: true });
      }
    }

    return json({ error: "Not found" }, 404);
  },
};