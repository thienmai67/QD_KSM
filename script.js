// ===== Dữ liệu gốc: chỉ lưu chuỗi băm SHA-256, không lưu họ tên thật =====
const ADMIN_HASH = "6d856f71f14211189fc2f9c8e5579391be53d4b129baf819d43cfb8fee923090";

const SEED_MEMBERS = [
  {
    id: "admin",
    nameHash: ADMIN_HASH,
    displayName: "Admin",
    color: "#ffd166",
    avatar: "",
    active: true,
    isAdmin: true,
    text: "Chào mừng bạn đến với Lễ Hội Tuyết Hừng Đông cùng Admin 👑🎄"
  },
  {
    id: "m1",
    nameHash: "2f476fb816eea160ed69e488a43229823c4fba2e387579ed5c14c5e3f8d74af4",
    displayName: "",
    color: "#ff8fd1",
    avatar: "",
    active: true,
    text: "Chào mừng bạn đến với Lễ Hội Tuyết Hừng Đông. Tuyết rơi cũng phải nhường đường cho sự xuất hiện này, chúc bạn Noel ấm áp và nhiều quà."
  },
  {
    id: "m2",
    nameHash: "54b24d3b9b6f95c926bb1f74bd16e6e93180785c487c9b59c7e1bb44a90985e5",
    displayName: "",
    color: "#4da3ff",
    avatar: "",
    active: true,
    text: "Chào mừng bạn đến với Lễ Hội Tuyết Hừng Đông. Cổng băng mở rồi, vào quẩy thôi, chúc bạn Noel vui hết nấc."
  }
];

const STORAGE_KEYS = {
  MEMBERS: "my_friend_members",
  JOIN_REQUESTS: "my_friend_join_requests",
  ADMIN_PASS: "my_friend_admin_pass",
  ADMIN_LOCK: "my_friend_admin_lock",
  SITE_THEME: "my_friend_site_theme",
  SITE_CREST: "my_friend_site_crest"
};

const DEFAULT_SITE_CREST = "./images/images.jpg";
const MAX_DAILY_TURNS = 3;
const MEMORY_SYMBOLS = ["🦉", "❄️", "🎁", "🎄", "⛄", "🔥"];

// ===== 16 chủ đề trang web chia theo 4 mùa (mỗi mùa 4 mẫu) =====
const SITE_THEMES = {
  // Mùa Xuân (4 mẫu)
  xuan_1: {
    season: "xuan", name: "Hoa Đào Ngày Tết", icon: "🌸", tag: "MÙA XUÂN · HOA ĐÀO",
    sky: ["#f472b6", "#f9a8d4", "#fce7f3", "#fff5f9"],
    card: ["rgba(94, 24, 62, .78)", "rgba(56, 12, 38, .86)"],
    btn: ["#ec4899", "#fb7185", "#ffd166"],
    effect: "petals", particles: ["#ff85b3", "#fbcfe8", "#ffd166"]
  },
  xuan_2: {
    season: "xuan", name: "Mai Vàng Rực Nắng", icon: "🌼", tag: "MÙA XUÂN · MAI VÀNG",
    sky: ["#d97706", "#fbbf24", "#fef3c7", "#fffbeb"],
    card: ["rgba(86, 52, 8, .78)", "rgba(52, 28, 4, .88)"],
    btn: ["#f59e0b", "#fbbf24", "#2ee6a8"],
    effect: "petals", particles: ["#fde047", "#fbbf24", "#ffffff"]
  },
  xuan_3: {
    season: "xuan", name: "Lộc Biếc Đầu Xuân", icon: "🌿", tag: "MÙA XUÂN · LỘC BIẾC",
    sky: ["#059669", "#34d399", "#d1fae5", "#f0fdf4"],
    card: ["rgba(6, 68, 52, .78)", "rgba(4, 42, 34, .88)"],
    btn: ["#10b981", "#2dd4bf", "#fde047"],
    effect: "fireflies", particles: ["#6ee7b7", "#fef08a", "#ffffff"]
  },
  xuan_4: {
    season: "xuan", name: "Đêm Hội Pháo Hoa", icon: "🎆", tag: "MÙA XUÂN · PHÁO HOA",
    sky: ["#312e81", "#5b21b6", "#a855f7", "#fdf4ff"],
    card: ["rgba(38, 18, 86, .8)", "rgba(20, 10, 52, .88)"],
    btn: ["#f43f5e", "#ec4899", "#facc15"],
    effect: "confetti", particles: ["#f43f5e", "#facc15", "#38bdf8"]
  },
  // Mùa Hạ (4 mẫu)
  ha_1: {
    season: "ha", name: "Biển Xanh Nắng Vàng", icon: "🏖️", tag: "MÙA HẠ · BIỂN XANH",
    sky: ["#0284c7", "#22d3ee", "#cffafe", "#f0f9ff"],
    card: ["rgba(8, 58, 92, .76)", "rgba(6, 36, 64, .86)"],
    btn: ["#0ea5e9", "#06b6d4", "#ffd166"],
    effect: "bokeh", particles: ["#7dd3fc", "#fde047", "#ffffff"]
  },
  ha_2: {
    season: "ha", name: "Hoàng Hôn Rực Lửa", icon: "🌅", tag: "MÙA HẠ · HOÀNG HÔN",
    sky: ["#dc2626", "#f97316", "#fed7aa", "#fff7ed"],
    card: ["rgba(88, 22, 18, .78)", "rgba(52, 12, 14, .88)"],
    btn: ["#ef4444", "#f97316", "#facc15"],
    effect: "embers", particles: ["#fb923c", "#fde047", "#ffffff"]
  },
  ha_3: {
    season: "ha", name: "Đom Đóm Đêm Hè", icon: "🪄", tag: "MÙA HẠ · ĐOM ĐÓM",
    sky: ["#064e3b", "#0f766e", "#5eead4", "#ecfeff"],
    card: ["rgba(6, 46, 42, .8)", "rgba(4, 28, 28, .9)"],
    btn: ["#14b8a6", "#10b981", "#bef264"],
    effect: "fireflies", particles: ["#bef264", "#fde047", "#5eead4"]
  },
  ha_4: {
    season: "ha", name: "Mưa Rào Nhiệt Đới", icon: "🌦️", tag: "MÙA HẠ · MƯA RÀO",
    sky: ["#0e7490", "#0284c7", "#bae6fd", "#f0f9ff"],
    card: ["rgba(10, 44, 78, .8)", "rgba(6, 26, 52, .88)"],
    btn: ["#06b6d4", "#3b82f6", "#a5f3fc"],
    effect: "rain", particles: ["#a5f3fc", "#38bdf8", "#ffffff"]
  },
  // Mùa Thu (4 mẫu)
  thu_1: {
    season: "thu", name: "Lá Vàng Chiều Thu", icon: "🍁", tag: "MÙA THU · LÁ VÀNG",
    sky: ["#b45309", "#f59e0b", "#fde68a", "#fffbeb"],
    card: ["rgba(82, 38, 12, .78)", "rgba(48, 20, 8, .88)"],
    btn: ["#ea580c", "#f59e0b", "#fde047"],
    effect: "petals", particles: ["#fb923c", "#fbbf24", "#ef4444"]
  },
  thu_2: {
    season: "thu", name: "Trăng Rằm Trung Thu", icon: "🏮", tag: "MÙA THU · TRUNG THU",
    sky: ["#1e1b4b", "#4338ca", "#818cf8", "#eef2ff"],
    card: ["rgba(28, 22, 74, .8)", "rgba(16, 12, 46, .9)"],
    btn: ["#f59e0b", "#ef4444", "#fde047"],
    effect: "bokeh", particles: ["#fde047", "#fb923c", "#ffffff"]
  },
  thu_3: {
    season: "thu", name: "Tím Sương Mù", icon: "🪻", tag: "MÙA THU · SƯƠNG TÍM",
    sky: ["#6b21a8", "#a855f7", "#e9d5ff", "#faf5ff"],
    card: ["rgba(62, 20, 92, .78)", "rgba(38, 10, 62, .88)"],
    btn: ["#a855f7", "#ec4899", "#f9a8d4"],
    effect: "hearts", particles: ["#f0abfc", "#f9a8d4", "#ffffff"]
  },
  thu_4: {
    season: "thu", name: "Ngân Hà Đêm Thu", icon: "🌌", tag: "MÙA THU · NGÂN HÀ",
    sky: ["#0f172a", "#1e293b", "#475569", "#cbd5e1"],
    card: ["rgba(15, 23, 48, .82)", "rgba(8, 12, 28, .92)"],
    btn: ["#6366f1", "#22d3ee", "#fde047"],
    effect: "stars", particles: ["#e0e7ff", "#38bdf8", "#fde68a"]
  },
  // Mùa Đông (4 mẫu)
  dong_1: {
    season: "dong", name: "Tuyết Hừng Đông", icon: "❄️", tag: "16/12 · MÙA ĐÔNG",
    sky: ["#4b9eff", "#8cd0ff", "#cfeaff", "#f3fbff"],
    card: ["rgba(12, 42, 96, .78)", "rgba(8, 28, 68, .85)"],
    btn: ["#0b6bff", "#19c2ff", "#ffd166"],
    effect: "crystal", particles: ["#ffffff", "#bfe6ff", "#8fd4ff"]
  },
  dong_2: {
    season: "dong", name: "Giáng Sinh Ấm Áp", icon: "🎄", tag: "MÙA ĐÔNG · GIÁNG SINH",
    sky: ["#14532d", "#991b1b", "#fca5a5", "#fef2f2"],
    card: ["rgba(68, 16, 24, .8)", "rgba(22, 46, 30, .88)"],
    btn: ["#dc2626", "#16a34a", "#facc15"],
    effect: "crystal", particles: ["#ffffff", "#fde047", "#fda4af"]
  },
  dong_3: {
    season: "dong", name: "Cực Quang Bắc Cực", icon: "🌌", tag: "MÙA ĐÔNG · CỰC QUANG",
    sky: ["#042f2e", "#1e3a8a", "#5eead4", "#e0f2fe"],
    card: ["rgba(8, 42, 64, .8)", "rgba(6, 24, 48, .9)"],
    btn: ["#14b8a6", "#6366f1", "#a855f7"],
    effect: "aurora", particles: ["#2dd4bf", "#a855f7", "#e0f2fe"]
  },
  dong_4: {
    season: "dong", name: "Bão Tuyết Bạch Kim", icon: "🌨️", tag: "MÙA ĐÔNG · BẠCH KIM",
    sky: ["#334155", "#64748b", "#cbd5e1", "#f8fafc"],
    card: ["rgba(28, 40, 62, .8)", "rgba(15, 24, 40, .9)"],
    btn: ["#2563eb", "#38bdf8", "#e2e8f0"],
    effect: "blizzard", particles: ["#ffffff", "#bae6fd", "#e2e8f0"]
  }
};

// ===== Chuẩn hóa dữ liệu & băm SHA-256 =====
async function sha256(text) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("NO_SUBTLE_CRYPTO");
  }
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function normalizeName(s) {
  return String(s || "").normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
}

function safeColor(color) {
  return /^#[0-9a-f]{6}$/i.test(String(color || "").trim()) ? color.trim() : "#4da3ff";
}

function todayKey() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

function formatTypedName(s) {
  const clean = String(s || "").normalize("NFC").trim().replace(/\s+/g, " ");
  if (!clean) return "";
  if (clean === clean.toLowerCase()) {
    return clean.split(" ").map(w => w ? w[0].toUpperCase() + w.slice(1) : "").join(" ");
  }
  return clean;
}

function getPublicName(member) {
  return member.displayName || "Người bạn mới";
}

function normalizeMember(m) {
  const today = todayKey();
  const dg = m.dailyGames && m.dailyGames.date === today
    ? {
        date: today,
        mysteryLeft: Math.max(0, Math.min(MAX_DAILY_TURNS, Number(m.dailyGames.mysteryLeft ?? MAX_DAILY_TURNS))),
        memoryLeft: Math.max(0, Math.min(MAX_DAILY_TURNS, Number(m.dailyGames.memoryLeft ?? MAX_DAILY_TURNS)))
      }
    : { date: today, mysteryLeft: MAX_DAILY_TURNS, memoryLeft: MAX_DAILY_TURNS };

  // Xóa tên giả mặc định cũ nếu tồn tại trong localStorage trước đó
  let displayName = String(m.displayName || "").trim();
  if ((m.id === "m1" && displayName === "Bảo Ngọc") || (m.id === "m2" && displayName === "Minh Khôi")) {
    displayName = "";
  }

  return {
    id: String(m.id || "m" + Date.now()),
    nameHash: String(m.nameHash || ""),
    realName: String(m.realName || "").trim(),
    displayName,
    isAdmin: Boolean(m.isAdmin || m.id === "admin"),
    color: safeColor(m.color),
    bgColor: /^#[0-9a-f]{6}$/i.test(String(m.bgColor || "").trim()) ? String(m.bgColor).trim() : "",
    bgImage: String(m.bgImage || ""),
    bgPalette: m.bgPalette && m.bgPalette.primary ? {
      primary: safeColor(m.bgPalette.primary),
      accent: safeColor(m.bgPalette.accent),
      secondary: safeColor(m.bgPalette.secondary),
      autoEffect: String(m.bgPalette.autoEffect || "crystal")
    } : null,
    effectStyle: String(m.effectStyle || "auto"),
    text: String(m.text || ""),
    avatar: String(m.avatar || ""),
    active: m.active !== false,
    passHash: m.passHash ? String(m.passHash) : null,
    passwordPrompted: Boolean(m.passwordPrompted),
    friends: Array.isArray(m.friends) ? [...new Set(m.friends.map(String))] : [],
    outgoingRequests: Array.isArray(m.outgoingRequests) ? [...new Set(m.outgoingRequests.map(String))] : [],
    incomingRequests: Array.isArray(m.incomingRequests) ? [...new Set(m.incomingRequests.map(String))] : [],
    notifications: Array.isArray(m.notifications) ? m.notifications.slice(-15) : [],
    sentGiftsTo: Array.isArray(m.sentGiftsTo) ? [...new Set(m.sentGiftsTo.map(String))] : [],
    sentHeartsTo: Array.isArray(m.sentHeartsTo) ? [...new Set(m.sentHeartsTo.map(String))] : [],
    giftsReceived: Math.max(0, Number(m.giftsReceived) || 0),
    heartsReceived: Math.max(0, Number(m.heartsReceived) || 0),
    gamePoints: Math.max(0, Number(m.gamePoints) || 0),
    dailyGames: dg
  };
}

function computeScore(member) {
  return member.gamePoints + member.giftsReceived * 10 + member.heartsReceived * 5;
}

// ===== Tầng dữ liệu: API dùng chung QD_KSM, localStorage chỉ giữ phiên và tùy chọn máy này =====
const API_BASE = "https://qd-ksm-api.qdksm67.workers.dev";
async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("qd_ksm_token") || "";
  const res = await fetch(API_BASE + path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}), ...(options.headers || {}) }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "API lỗi " + res.status);
  return data;
}
async function apiLogin(name, password = "") {
  const data = await apiFetch("/api/login", { method: "POST", body: JSON.stringify({ name, password }) });
  localStorage.setItem("qd_ksm_token", data.token);
  return data;
}
const DataService = {
  async getMembers() {
    let remote = [];
    try {
      const data = await apiFetch("/api/members");
      remote = data.members || [];
    } catch { remote = []; }
    let local = [];
    try { local = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || "[]"); } catch { local = []; }
    const localById = new Map(local.map(m => [m.id, m]));
    let friendships = [];
    if (localStorage.getItem("qd_ksm_token")) {
      try { friendships = (await apiFetch("/api/friends")).friendships || []; } catch { friendships = []; }
    }
    const meId = localStorage.getItem("qd_ksm_member_id") || "";
    const list = remote.map(r => {
      const old = localById.get(r.id) || {};
      const seed = SEED_MEMBERS.find(m => m.id === r.id) || {};
      const friends = [], outgoingRequests = [], incomingRequests = [];
      for (const f of friendships) {
        if (f.status === "accepted") {
          if (f.member_a === r.id) friends.push(f.member_b);
          if (f.member_b === r.id) friends.push(f.member_a);
        } else if (f.member_a === r.id) outgoingRequests.push(f.member_b);
        else if (f.member_b === r.id) incomingRequests.push(f.member_a);
      }
      return normalizeMember({
        ...old, id: r.id, nameHash: seed.nameHash || old.nameHash || "",
        displayName: r.displayName || old.displayName || "", text: r.greeting || old.text || "",
        color: r.color, avatar: r.avatar || old.avatar || "", isAdmin: r.isAdmin, active: true,
        giftsReceived: r.giftsReceived, heartsReceived: r.heartsReceived, gamePoints: r.gameScore,
        friends: r.id === meId || friends.length ? friends : (old.friends || []),
        outgoingRequests, incomingRequests
      });
    });
    const finalList = list.length ? list : SEED_MEMBERS.map(normalizeMember);
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(finalList));
    return finalList;
  },

  async saveMembers(list) {
    const clean = list.map(normalizeMember);
    let before = [];
    try { before = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || "[]"); } catch { before = []; }
    const beforeById = new Map(before.map(m => [m.id, m]));
    const meId = localStorage.getItem("qd_ksm_member_id") || "";
    const meBefore = beforeById.get(meId), meNow = clean.find(m => m.id === meId);
    if (meId && meBefore && meNow && localStorage.getItem("qd_ksm_token")) {
      for (const to of meNow.sentGiftsTo.filter(id => !(meBefore.sentGiftsTo || []).includes(id))) {
        apiFetch("/api/gifts", { method: "POST", body: JSON.stringify({ to, kind: "gift" }) }).catch(() => {});
      }
      for (const to of meNow.sentHeartsTo.filter(id => !(meBefore.sentHeartsTo || []).includes(id))) {
        apiFetch("/api/gifts", { method: "POST", body: JSON.stringify({ to, kind: "heart" }) }).catch(() => {});
      }
      for (const to of meNow.outgoingRequests.filter(id => !(meBefore.outgoingRequests || []).includes(id))) {
        apiFetch("/api/friends/request", { method: "POST", body: JSON.stringify({ to }) }).catch(() => {});
      }
      for (const from of (meBefore.incomingRequests || []).filter(id => !meNow.incomingRequests.includes(id) && meNow.friends.includes(id))) {
        apiFetch("/api/friends/accept", { method: "POST", body: JSON.stringify({ from }) }).catch(() => {});
      }
      const gained = meNow.gamePoints - (meBefore.gamePoints || 0);
      if (gained > 0) apiFetch("/api/game/score", { method: "POST", body: JSON.stringify({ points: gained }) }).catch(() => {});
    }
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(clean));
    return clean;
  },

  async findMemberById(id) {
    const list = await this.getMembers();
    return list.find(m => m.id === id) || null;
  },

  async findActiveMemberByHash(nameHash) {
    const list = await this.getMembers();
    return list.find(m => m.nameHash === nameHash && m.active) || null;
  },

  async updateMember(id, updater) {
    const list = await this.getMembers();
    const idx = list.findIndex(m => m.id === id);
    if (idx === -1) return null;
    list[idx] = normalizeMember(updater(list[idx]));
    await this.saveMembers(list);
    return list[idx];
  },

  // Gửi lời mời kết bạn 2 chiều (hiển thị trạng thái chờ chấp nhận)
  async sendFriendRequest(fromId, toId) {
    if (fromId === toId) return { ok: false };
    const list = await this.getMembers();
    const from = list.find(m => m.id === fromId);
    const to = list.find(m => m.id === toId);
    if (!from || !to || !from.active || !to.active) return { ok: false };
    if (from.friends.includes(toId)) return { ok: false };

    // Nếu đối phương đã gửi lời mời trước đó thì chấp nhận luôn
    if (from.incomingRequests.includes(toId)) {
      return await this.respondFriendRequest(fromId, toId, true);
    }
    if (!from.outgoingRequests.includes(toId)) from.outgoingRequests.push(toId);
    if (!to.incomingRequests.includes(fromId)) to.incomingRequests.push(fromId);
    await this.saveMembers(list);
    return { ok: true, accepted: false };
  },

  async cancelFriendRequest(fromId, toId) {
    const list = await this.getMembers();
    const from = list.find(m => m.id === fromId);
    const to = list.find(m => m.id === toId);
    if (!from || !to) return false;
    from.outgoingRequests = from.outgoingRequests.filter(id => id !== toId);
    to.incomingRequests = to.incomingRequests.filter(id => id !== fromId);
    await this.saveMembers(list);
    return true;
  },

  async respondFriendRequest(meId, fromId, accept) {
    const list = await this.getMembers();
    const me = list.find(m => m.id === meId);
    const sender = list.find(m => m.id === fromId);
    if (!me || !sender) return { ok: false };

    me.incomingRequests = me.incomingRequests.filter(id => id !== fromId);
    sender.outgoingRequests = sender.outgoingRequests.filter(id => id !== meId);

    if (accept) {
      if (!me.friends.includes(fromId)) me.friends.push(fromId);
      if (!sender.friends.includes(meId)) sender.friends.push(meId);
      sender.notifications.push({
        id: "n" + Date.now() + Math.random().toString(16).slice(2, 6),
        text: `🎉 ${getPublicName(me)} đã chấp nhận lời mời kết bạn của bạn!`
      });
    }
    await this.saveMembers(list);
    return { ok: true, accepted: accept };
  },

  async dismissNotification(memberId, notifyId) {
    return this.updateMember(memberId, m => ({
      ...m,
      notifications: m.notifications.filter(n => n.id !== notifyId)
    }));
  },

  // Mỗi người chỉ được tặng tối đa 1 hộp quà và 1 lượt tim cho mỗi người bạn
  async sendGift(fromId, toId) {
    const list = await this.getMembers();
    const from = list.find(m => m.id === fromId);
    const to = list.find(m => m.id === toId);
    if (!from || !to || !from.friends.includes(toId)) return false;
    if (from.sentGiftsTo.includes(toId)) return false;
    from.sentGiftsTo.push(toId);
    to.giftsReceived += 1;
    await this.saveMembers(list);
    return true;
  },

  async sendHeart(fromId, toId) {
    const list = await this.getMembers();
    const from = list.find(m => m.id === fromId);
    const to = list.find(m => m.id === toId);
    if (!from || !to || !from.friends.includes(toId)) return false;
    if (from.sentHeartsTo.includes(toId)) return false;
    from.sentHeartsTo.push(toId);
    to.heartsReceived += 1;
    await this.saveMembers(list);
    return true;
  },

  // Yêu cầu mở cổng chờ Admin duyệt cho người mới
  async getJoinRequests() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.JOIN_REQUESTS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async saveJoinRequests(reqs) {
    localStorage.setItem(STORAGE_KEYS.JOIN_REQUESTS, JSON.stringify(reqs));
    return reqs;
  },

  async findJoinRequestByHash(nameHash) {
    const reqs = await this.getJoinRequests();
    return reqs.find(r => r.nameHash === nameHash) || null;
  },

  async addJoinRequest({ nameHash, displayName }) {
    const reqs = await this.getJoinRequests();
    if (reqs.some(r => r.nameHash === nameHash)) return false;
    const cleanName = formatTypedName(displayName) || "Người bạn mới";
    reqs.push({
      id: "jr" + Date.now(),
      nameHash,
      realName: cleanName,
      displayName: cleanName,
      createdAt: Date.now()
    });
    await this.saveJoinRequests(reqs);
    return true;
  },

  async removeJoinRequestByHash(nameHash) {
    const reqs = await this.getJoinRequests();
    const next = reqs.filter(r => r.nameHash !== nameHash);
    if (next.length !== reqs.length) await this.saveJoinRequests(next);
  },

  async resolveJoinRequest(reqId, approve) {
    const reqs = await this.getJoinRequests();
    const req = reqs.find(r => r.id === reqId);
    if (!req) return false;

    if (approve) {
      const list = await this.getMembers();
      if (!list.some(m => m.nameHash === req.nameHash)) {
        const cleanReal = req.realName || req.displayName || "";
        list.push(normalizeMember({
          id: "m" + Date.now(),
          nameHash: req.nameHash,
          realName: cleanReal,
          displayName: req.displayName || cleanReal,
          color: "#4da3ff",
          text: "Chào mừng bạn đến với Lễ Hội Tuyết Hừng Đông 🎄",
          active: true
        }));
        await this.saveMembers(list);
      }
    }
    await this.saveJoinRequests(reqs.filter(r => r.id !== reqId));
    return true;
  },

  getAdminPassHash() {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_PASS);
  },

  setAdminPassHash(hash) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_PASS, hash);
  },

  getAdminLock() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ADMIN_LOCK);
      return raw ? JSON.parse(raw) : { fails: 0, until: 0 };
    } catch {
      return { fails: 0, until: 0 };
    }
  },

  setAdminLock(lockState) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_LOCK, JSON.stringify(lockState));
  },

  getSiteTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.SITE_THEME);
    return saved && SITE_THEMES[saved] ? saved : "dong_1";
  },

  setSiteTheme(themeId) {
    if (!SITE_THEMES[themeId]) return;
    localStorage.setItem(STORAGE_KEYS.SITE_THEME, themeId);
  },

  getSiteCrest() {
    return localStorage.getItem(STORAGE_KEYS.SITE_CREST) || DEFAULT_SITE_CREST;
  },

  setSiteCrest(src) {
    localStorage.setItem(STORAGE_KEYS.SITE_CREST, src || DEFAULT_SITE_CREST);
  }
};

// ===== Âm thanh WebAudio (chỉ phát sau lần chạm đầu tiên) =====
let AC = null;
let audioUnlocked = false;

function unlockAudio() {
  audioUnlocked = true;
  if (!AC) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) AC = new AudioCtx();
  }
  if (AC && AC.state === "suspended") AC.resume().catch(() => {});
}

document.addEventListener("pointerdown", unlockAudio, { once: true });
document.addEventListener("keydown", unlockAudio, { once: true });

function audio() {
  if (!audioUnlocked) return null;
  if (!AC) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) AC = new AudioCtx();
  }
  if (AC && AC.state === "suspended") AC.resume().catch(() => {});
  return AC;
}

function tone(freq, delay = 0, dur = 0.35, type = "sine", gain = 0.12) {
  const ac = audio();
  if (!ac) return;
  const o = ac.createOscillator();
  const v = ac.createGain();
  o.type = type;
  o.frequency.value = freq;
  v.gain.setValueAtTime(gain, ac.currentTime + delay);
  v.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + dur);
  o.connect(v).connect(ac.destination);
  o.start(ac.currentTime + delay);
  o.stop(ac.currentTime + delay + dur);
}

const bells = () => [1318, 1568, 2093, 1568].forEach((f, i) => tone(f, i * 0.16, 0.5, "sine", 0.09));
const successSound = () => {
  [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * 0.11, 0.55, "triangle", 0.13));
  [2093, 2637].forEach((f, i) => tone(f, 0.65 + i * 0.14, 0.7, "sine", 0.08));
};
const failSound = () => {
  tone(196, 0, 0.35, "sawtooth", 0.06);
  tone(147, 0.14, 0.45, "sawtooth", 0.06);
};
const giftSound = () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.08, 0.36, "triangle", 0.1));
const heartSound = () => {
  tone(880, 0, 0.18, "sine", 0.09);
  tone(1318, 0.09, 0.28, "sine", 0.09);
};

// ===== Phần tử giao diện & trạng thái =====
const $ = id => document.getElementById(id);

const loginCard = $("loginCard");
const countCard = $("countCard");
const resultCard = $("resultCard");
const adminCard = $("adminCard");

const nameInput = $("nameInput");
const msg = $("msg");
const memberPassBox = $("memberPassBox");
const memberPass = $("memberPass");
const memberPassMsg = $("memberPassMsg");
const adminBox = $("adminBox");
const adminPass = $("adminPass");
const adminMsg = $("adminMsg");

let pendingMemberId = null;
let pendingTypedName = "";
let pendingJoinCandidate = null;
let currentMemberId = null;
let isAdminSession = false;
let adminTypedName = "";
let isCountingDown = false;
let typingTimer = null;
let editingMemberId = null;

// Trạng thái mini-game lật thẻ 3x4
const memoryState = {
  active: false,
  deck: [],
  flipped: [],
  matchedCount: 0,
  moves: 0,
  locked: false
};

function shake(el) {
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}

function showOnly(card) {
  [loginCard, countCard, resultCard, adminCard].forEach(c => c.classList.add("hidden"));
  card.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetPasswordInputs(scope = document) {
  scope.querySelectorAll(".pass-wrap input").forEach(inp => {
    inp.value = "";
    inp.type = "password";
  });
  scope.querySelectorAll(".eye-btn").forEach(btn => {
    btn.textContent = "👁️";
    btn.setAttribute("aria-label", "Hiện mật khẩu");
  });
}

// Nút con mắt hiện/ẩn dùng chung cho mọi ô mật khẩu
document.addEventListener("click", e => {
  const btn = e.target.closest(".eye-btn");
  if (!btn) return;
  const target = $(btn.dataset.target);
  if (!target) return;
  const showing = target.type === "text";
  target.type = showing ? "password" : "text";
  btn.textContent = showing ? "👁️" : "🙈";
  btn.setAttribute("aria-label", showing ? "Hiện mật khẩu" : "Ẩn mật khẩu");
  target.focus();
});

// ===== Đăng nhập cổng băng =====
nameInput.addEventListener("input", () => {
  unlockAudio();
  tone(880 + Math.random() * 440, 0, 0.07, "sine", 0.025);
  pendingMemberId = null;
  pendingTypedName = "";
  pendingJoinCandidate = null;
  adminBox.classList.add("hidden");
  memberPassBox.classList.add("hidden");
  $("joinRequestBox").classList.add("hidden");
  msg.textContent = "";
  adminMsg.textContent = "";
  memberPassMsg.textContent = "";
  resetPasswordInputs(loginCard);
});

async function openGate() {
  if (isCountingDown) return;
  unlockAudio();
  bells();

  const normalized = normalizeName(nameInput.value);
  if (!normalized) {
    failSound();
    shake(loginCard);
    msg.textContent = "Vui lòng nhập họ và tên đầy đủ ❄️";
    return;
  }

  let hash = "";
  try {
    hash = await sha256(normalized);
  } catch {
    msg.textContent = "Trình duyệt cần chạy qua HTTPS hoặc localhost để bảo mật SHA-256 ❄️";
    return;
  }

  if (hash === ADMIN_HASH) {
    pendingMemberId = null;
    pendingJoinCandidate = null;
    adminTypedName = formatTypedName(nameInput.value);
    memberPassBox.classList.add("hidden");
    $("joinRequestBox").classList.add("hidden");
    adminBox.classList.remove("hidden");
    msg.textContent = "";
    adminMsg.textContent = "";
    adminPass.focus();
    return;
  }

  adminBox.classList.add("hidden");
  const member = await DataService.findActiveMemberByHash(hash);
  if (!member) {
    pendingMemberId = null;
    memberPassBox.classList.add("hidden");
    failSound();
    shake(loginCard);

    const waiting = await DataService.findJoinRequestByHash(hash);
    if (waiting) {
      pendingJoinCandidate = null;
      $("joinRequestBox").classList.add("hidden");
      msg.textContent = "⏳ Chời xíu ạ, khứa admin sẽ duyệt cho bạn ạ!";
    } else {
      pendingJoinCandidate = { nameHash: hash, displayName: formatTypedName(nameInput.value) };
      msg.textContent = "Hãy gửi yêu cầu bên dưới để được vào nha ah bạn ạ";
      $("joinRequestBox").classList.remove("hidden");
    }
    return;
  }

  pendingJoinCandidate = null;
  $("joinRequestBox").classList.add("hidden");
  msg.textContent = "";
  pendingTypedName = formatTypedName(nameInput.value);

  if (member.passHash) {
    pendingMemberId = member.id;
    memberPassBox.classList.remove("hidden");
    memberPassMsg.textContent = "";
    memberPass.focus();
    return;
  }

  try {
    await apiLogin(nameInput.value);
    localStorage.setItem("qd_ksm_member_id", member.id);
  } catch { /* API tạm lỗi vẫn vào bằng dữ liệu máy này */ }
  countdown(() => showMember(member.id, pendingTypedName));
}

$("sendJoinReqBtn").addEventListener("click", async () => {
  if (!pendingJoinCandidate) return;
  unlockAudio();
  await DataService.addJoinRequest(pendingJoinCandidate);
  pendingJoinCandidate = null;
  $("joinRequestBox").classList.add("hidden");
  bells();
  msg.textContent = "⏳ Đã gửi yêu cầu! Tài khoản đang chờ Admin duyệt mở cổng.";
});

async function verifyMemberPass() {
  if (isCountingDown || !pendingMemberId) return;
  unlockAudio();

  const pass = memberPass.value;
  if (!pass) {
    memberPassMsg.textContent = "Vui lòng nhập mật khẩu của bạn";
    return;
  }

  const member = await DataService.findMemberById(pendingMemberId);
  if (!member || !member.active || !member.passHash) {
    memberPassMsg.textContent = "Không tìm thấy thông tin cổng cá nhân ❄️";
    return;
  }

  const hash = await sha256(pass);
  if (hash !== member.passHash) {
    failSound();
    shake(loginCard);
    memberPassMsg.textContent = "Mật khẩu chưa đúng ❄️";
    return;
  }

  const verifiedId = member.id;
  const typedName = pendingTypedName;
  pendingMemberId = null;
  resetPasswordInputs(memberPassBox);
  memberPassBox.classList.add("hidden");
  countdown(() => showMember(verifiedId, typedName));
}

function countdown(done) {
  isCountingDown = true;
  showOnly(countCard);
  const countEl = $("count");
  const finish = () => { isCountingDown = false; done(); };
  if (!window.gsap) {
    let n = 3; countEl.textContent = n; tone(784, 0, 0.3, "triangle", 0.12);
    const t = setInterval(() => {
      n--;
      if (n > 0) { countEl.textContent = n; tone(784, 0, 0.3, "triangle", 0.12); }
      else { clearInterval(t); finish(); }
    }, 850);
    return;
  }
  const tl = gsap.timeline({ onComplete: finish });
  gsap.set([".gate-left", ".gate-right"], { xPercent: 0, rotateY: 0, opacity: 1 });
  gsap.set(".gate-glow", { opacity: 0 });
  [3, 2, 1].forEach((n, i) => {
    tl.call(() => { countEl.textContent = n; tone(659 + i * 130, 0, 0.35, "triangle", 0.13); })
      .fromTo(countEl, { scale: 2.4, opacity: 0, rotate: -8 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.42, ease: "back.out(2.2)" })
      .fromTo(".gate-ring", { scale: 0.4, opacity: 0.9 }, { scale: 2.1, opacity: 0, duration: 0.55, ease: "power2.out" }, "<")
      .to(countEl, { scale: 0.82, opacity: 0.25, duration: 0.22, ease: "power2.in" }, "+=0.12");
  });
  tl.call(() => {
      countEl.textContent = "❄️";
      tone(1046, 0, 0.6, "triangle", 0.15); tone(1318, 0.12, 0.7, "sine", 0.12);
      if (window.confetti) {
        const base = { particleCount: 90, spread: 75, startVelocity: 48, colors: ["#ffffff", "#7dd3fc", "#ffd166", "#ff8fd1"] };
        confetti({ ...base, angle: 60, origin: { x: 0, y: 0.75 } });
        confetti({ ...base, angle: 120, origin: { x: 1, y: 0.75 } });
      }
    })
    .fromTo(countEl, { scale: 0.4, opacity: 0 }, { scale: 1.25, opacity: 1, duration: 0.35, ease: "back.out(2.5)" })
    .to(".gate-glow", { opacity: 1, duration: 0.3 }, "<")
    .to(".gate-left", { xPercent: -108, rotateY: 38, duration: 0.75, ease: "power3.inOut" }, "<")
    .to(".gate-right", { xPercent: 108, rotateY: -38, duration: 0.75, ease: "power3.inOut" }, "<")
    .to(countEl, { scale: 1.7, opacity: 0, duration: 0.35, ease: "power2.in" }, "-=0.25");
}

$("openBtn").addEventListener("click", openGate);
nameInput.addEventListener("keydown", e => { if (e.key === "Enter") openGate(); });
$("memberPassBtn").addEventListener("click", verifyMemberPass);
memberPass.addEventListener("keydown", e => { if (e.key === "Enter") verifyMemberPass(); });
$("closeBtn").addEventListener("click", () => location.reload());

// ===== Đăng nhập Admin & khóa 30 giây =====
async function handleAdminLogin() {
  unlockAudio();
  const lock = DataService.getAdminLock();
  const now = Date.now();
  if (now < lock.until) {
    const secs = Math.ceil((lock.until - now) / 1000);
    adminMsg.textContent = `Đang khóa tạm, thử lại sau ${secs} giây ❄️`;
    return;
  }

  const pass = adminPass.value;
  if (!pass) {
    adminMsg.textContent = "Admin chưa nhập mật khẩu";
    return;
  }

  const savedHash = DataService.getAdminPassHash();
  const hash = await sha256(pass);

  if (!savedHash) {
    DataService.setAdminPassHash(hash);
    DataService.setAdminLock({ fails: 0, until: 0 });
    adminMsg.textContent = "";
    resetPasswordInputs(adminBox);
    enterAdmin();
    return;
  }

  if (hash === savedHash) {
    DataService.setAdminLock({ fails: 0, until: 0 });
    adminMsg.textContent = "";
    resetPasswordInputs(adminBox);
    enterAdmin();
  } else {
    const nextFails = (lock.fails || 0) + 1;
    failSound();
    shake(loginCard);
    if (nextFails >= 3) {
      DataService.setAdminLock({ fails: 0, until: Date.now() + 30000 });
      adminMsg.textContent = "Sai quá 3 lần, khóa 30 giây ❄️";
    } else {
      DataService.setAdminLock({ fails: nextFails, until: 0 });
      adminMsg.textContent = `Mật khẩu Admin chưa đúng (${nextFails}/3)`;
    }
  }
}

$("adminBtn").addEventListener("click", handleAdminLogin);
adminPass.addEventListener("keydown", e => { if (e.key === "Enter") handleAdminLogin(); });

// ===== Trang cá nhân thành viên =====
let draftAvatar = "";
let draftBgColor = "";
let draftBgImage = "";
let draftBgPalette = null;
let draftEffectStyle = "auto";

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
}

function hexToRgb(hex) {
  const clean = safeColor(hex);
  return {
    r: parseInt(clean.slice(1, 3), 16),
    g: parseInt(clean.slice(3, 5), 16),
    b: parseInt(clean.slice(5, 7), 16)
  };
}

// Trích xuất 3 màu chủ đạo & gợi ý hiệu ứng phù hợp từ bất kỳ ảnh nền nào
function extractImagePalette(img) {
  const cv = document.createElement("canvas");
  cv.width = 32;
  cv.height = 32;
  const ctx = cv.getContext("2d");
  ctx.drawImage(img, 0, 0, 32, 32);
  const data = ctx.getImageData(0, 0, 32, 32).data;

  let sumR = 0, sumG = 0, sumB = 0, count = 0;
  let bestAccent = [77, 163, 255], bestScore = -1;
  let altAccent = [255, 209, 102], altScore = -1;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    sumR += r; sumG += g; sumB += b; count++;

    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const score = sat * 1.6 + (luma > 55 && luma < 235 ? 0.5 : 0);

    if (score > bestScore) {
      bestScore = score;
      bestAccent = [r, g, b];
    } else if (score > altScore) {
      const dist = Math.abs(r - bestAccent[0]) + Math.abs(g - bestAccent[1]) + Math.abs(b - bestAccent[2]);
      if (dist > 95) {
        altScore = score;
        altAccent = [r, g, b];
      }
    }
  }

  const avgR = sumR / count, avgG = sumG / count, avgB = sumB / count;
  const primary = rgbToHex(avgR, avgG, avgB);
  const accent = rgbToHex(bestAccent[0], bestAccent[1], bestAccent[2]);
  const secondary = altScore > 0
    ? rgbToHex(altAccent[0], altAccent[1], altAccent[2])
    : rgbToHex(Math.min(255, bestAccent[0] + 55), Math.min(255, bestAccent[1] + 55), Math.min(255, bestAccent[2] + 55));

  // Chọn hiệu ứng tự động hài hòa với tông màu ảnh
  const [ar, ag, ab] = bestAccent;
  const avgLuma = 0.299 * avgR + 0.587 * avgG + 0.114 * avgB;
  let autoEffect = "crystal";
  if (ar > ag + 40 && ar > ab + 40) autoEffect = "embers";
  else if (ar > 155 && ab > 120 && ag < ar - 20) autoEffect = "hearts";
  else if (ag > ar + 22 && ag >= ab) autoEffect = "aurora";
  else if (ar > 165 && ag > 135 && ab < 110) autoEffect = "bokeh";
  else if (avgLuma < 72) autoEffect = "stars";

  return { primary, accent, secondary, autoEffect };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return { h, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return rgbToHex(f(0), f(8), f(4));
}

// Tính bảng màu nút đối xứng trên vòng màu & tự cân bằng độ tương phản chữ theo nền
function computeSymmetricButtonTokens(baseHex) {
  const base = hexToRgb(baseHex);
  const { h, s } = rgbToHsl(base.r, base.g, base.b);

  // Nếu nền gần như xám/đen/trắng, dùng tông xanh băng - vàng hừng đông nổi bật
  const symHueA = s < 12 ? 202 : (h + 180) % 360;
  const symHueB = s < 12 ? 38 : (h + 214) % 360;
  const btnA = hslToHex(symHueA, 84, 52);
  const btnB = hslToHex(symHueB, 88, 57);

  const cA = hexToRgb(btnA);
  const cB = hexToRgb(btnB);
  const avgLuma = (0.299 * (cA.r + cB.r) + 0.587 * (cA.g + cB.g) + 0.114 * (cA.b + cB.b)) / 2;
  const btnText = avgLuma > 168 ? "#071a36" : "#ffffff";

  return {
    btnA,
    btnB,
    btnText,
    btnShadow: `rgba(${cA.r}, ${cA.g}, ${cA.b}, .52)`,
    ghostBg: `rgba(${Math.round(base.r * 0.22)}, ${Math.round(base.g * 0.22)}, ${Math.round(base.b * 0.22)}, .76)`,
    ghostBorder: btnA,
    ghostGlow: `rgba(${cA.r}, ${cA.g}, ${cA.b}, .32)`
  };
}

function setCardButtonTokens(tokens) {
  if (!tokens) {
    ["--btn-a", "--btn-b", "--btn-text", "--btn-shadow", "--ghost-bg", "--ghost-border", "--ghost-glow"]
      .forEach(v => resultCard.style.removeProperty(v));
    return;
  }
  resultCard.style.setProperty("--btn-a", tokens.btnA);
  resultCard.style.setProperty("--btn-b", tokens.btnB);
  resultCard.style.setProperty("--btn-text", tokens.btnText);
  resultCard.style.setProperty("--btn-shadow", tokens.btnShadow);
  resultCard.style.setProperty("--ghost-bg", tokens.ghostBg);
  resultCard.style.setProperty("--ghost-border", tokens.ghostBorder);
  resultCard.style.setProperty("--ghost-glow", tokens.ghostGlow);
}

function applyProfileTheme({ bgColor = "", bgImage = "", bgPalette = null, effectStyle = "auto", color = "#4da3ff" } = {}) {
  const validColor = /^#[0-9a-f]{6}$/i.test(String(bgColor || "").trim());

  if (bgImage) {
    const pal = bgPalette || { primary: "#0c2a60", accent: safeColor(color), secondary: "#bfe6ff", autoEffect: "crystal" };
    const p = hexToRgb(pal.primary);
    const btnTokens = computeSymmetricButtonTokens(pal.primary);

    document.body.style.setProperty("--bg-photo", `url("${bgImage}")`);
    document.body.classList.add("has-bg-photo");
    document.body.classList.remove("custom-theme");

    resultCard.style.setProperty("--c", btnTokens.btnA);
    resultCard.style.setProperty("--card-bg-a", `rgba(${Math.round(p.r * 0.35)}, ${Math.round(p.g * 0.35)}, ${Math.round(p.b * 0.35)}, .32)`);
    resultCard.style.setProperty("--card-bg-b", `rgba(${Math.round(p.r * 0.2)}, ${Math.round(p.g * 0.2)}, ${Math.round(p.b * 0.2)}, .46)`);
    resultCard.style.setProperty("--card-glow", btnTokens.btnA);
    setCardButtonTokens(btnTokens);
    resultCard.classList.add("custom-bg");

    const resolvedEffect = effectStyle === "auto" ? (pal.autoEffect || "crystal") : effectStyle;
    setCanvasEffect(resolvedEffect, [pal.accent, btnTokens.btnA, "#ffffff"]);
    return;
  }

  document.body.classList.remove("has-bg-photo");
  document.body.style.removeProperty("--bg-photo");

  if (validColor) {
    const clean = bgColor.trim();
    const { r, g, b } = hexToRgb(clean);
    const accent = safeColor(color);
    const btnTokens = computeSymmetricButtonTokens(clean);

    resultCard.style.setProperty("--c", btnTokens.btnA);
    resultCard.style.setProperty("--card-bg-a", `rgba(${Math.round(r * 0.72)}, ${Math.round(g * 0.72)}, ${Math.round(b * 0.72)}, .82)`);
    resultCard.style.setProperty("--card-bg-b", `rgba(${Math.round(r * 0.42)}, ${Math.round(g * 0.42)}, ${Math.round(b * 0.42)}, .9)`);
    resultCard.style.setProperty("--card-glow", btnTokens.btnA);
    setCardButtonTokens(btnTokens);
    resultCard.classList.add("custom-bg");

    document.body.style.setProperty("--page-bg-top", clean);
    document.body.style.setProperty("--page-bg-mid", `rgba(${r}, ${g}, ${b}, .55)`);
    document.body.classList.add("custom-theme");

    const resolvedEffect = effectStyle === "auto" ? "crystal" : effectStyle;
    setCanvasEffect(resolvedEffect, [accent, btnTokens.btnA, "#ffffff"]);
    return;
  }

  resultCard.classList.remove("custom-bg");
  document.body.classList.remove("custom-theme");
  setCardButtonTokens(null);
  resultCard.style.setProperty("--c", safeColor(color));
  const activeSite = SITE_THEMES[DataService.getSiteTheme()] || SITE_THEMES.dong_1;
  const resolvedEffect = effectStyle === "auto" ? activeSite.effect : effectStyle;
  setCanvasEffect(resolvedEffect, activeSite.particles);
}

function applySiteTheme(themeId) {
  const theme = SITE_THEMES[themeId] || SITE_THEMES.dong_1;
  const root = document.documentElement;
  theme.sky.forEach((c, i) => root.style.setProperty(`--site-sky-${i + 1}`, c));
  root.style.setProperty("--site-card-a", theme.card[0]);
  root.style.setProperty("--site-card-b", theme.card[1]);
  theme.btn.forEach((c, i) => root.style.setProperty(`--site-btn-${i + 1}`, c));

  const gate = loginCard.querySelector(".gate");
  const tag = loginCard.querySelector(".event-tag");
  if (gate) gate.textContent = theme.icon;
  if (tag) tag.textContent = theme.tag;

  if (!document.body.classList.contains("has-bg-photo") && !document.body.classList.contains("custom-theme")) {
    setCanvasEffect(theme.effect, theme.particles);
  }
}

function applyMemberIdentityUI(member) {
  applyProfileTheme({
    bgColor: member.bgColor,
    bgImage: member.bgImage,
    bgPalette: member.bgPalette,
    effectStyle: member.effectStyle,
    color: member.color
  });

  $("memberBadge").textContent = (member.isAdmin ? "👑 " : "") + getPublicName(member);
  $("memberTitle").textContent = member.displayName ? `Chào ${member.displayName}!` : "Chào mừng!";

  const avatarImg = $("avatarImg");
  const avatarFallback = $("avatarFallback");
  if (member.avatar) {
    avatarImg.onload = () => {
      avatarImg.classList.remove("hidden");
      avatarFallback.classList.add("hidden");
    };
    avatarImg.onerror = () => {
      avatarImg.classList.add("hidden");
      avatarFallback.classList.remove("hidden");
    };
    avatarImg.src = member.avatar;
  } else {
    avatarImg.removeAttribute("src");
    avatarImg.classList.add("hidden");
    avatarFallback.classList.remove("hidden");
  }
}

function renderMemberStats(member) {
  $("statGifts").textContent = member.giftsReceived;
  $("statHearts").textContent = member.heartsReceived;
  $("statScore").textContent = computeScore(member);
}

async function showMember(memberId, typedName = "") {
  let member = await DataService.findMemberById(memberId);
  if (!member) {
    location.reload();
    return;
  }

  // Lưu tên thật (chỉ ở localStorage phía trình duyệt) & tên hiển thị khi thành viên đăng nhập
  if (typedName && (!member.realName || !member.displayName)) {
    member = await DataService.updateMember(memberId, m => ({
      ...m,
      realName: m.realName || typedName,
      displayName: m.displayName || typedName
    })) || member;
  }

  currentMemberId = member.id;
  successSound();
  showOnly(resultCard);
  applyMemberIdentityUI(member);
  launchCelebration("full");

  if (typingTimer) clearInterval(typingTimer);
  let i = 0;
  const introEl = $("intro");
  introEl.textContent = "";
  typingTimer = setInterval(() => {
    introEl.textContent = member.text.slice(0, ++i);
    if (i % 4 === 0) tone(1200, 0, 0.04, "sine", 0.015);
    if (i >= member.text.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 34);

  renderMemberStats(member);
  $("backToAdminBtn").classList.toggle("hidden", !isAdminSession);
  $("securitySection").classList.toggle("hidden", member.isAdmin);
  if (member.isAdmin) {
    $("firstPassBox").classList.add("hidden");
  } else {
    renderFirstPasswordPrompt(member);
  }
  renderProfileEditor(member);
  renderSecurityPanel(member);
  renderGamesState(member);
  await refreshSocialViews();
}

async function refreshSocialViews() {
  const list = await DataService.getMembers();
  const me = list.find(m => m.id === currentMemberId);
  if (!me) return;
  renderMemberStats(me);
  renderNotifications(me, list);
  renderFriendSuggestions(me, list);
  renderLeaderboard(me, list);
}

// ===== Bảo mật mật khẩu cá nhân =====
function renderFirstPasswordPrompt(member) {
  const box = $("firstPassBox");
  $("firstPassMsg").textContent = "";
  resetPasswordInputs(box);
  if (!member.passHash && !member.passwordPrompted) box.classList.remove("hidden");
  else box.classList.add("hidden");
}

function renderSecurityPanel(member) {
  const setArea = $("setPassArea");
  const changeArea = $("changePassArea");
  $("securityMsg").textContent = "";
  resetPasswordInputs($("securityBox"));

  if (member.passHash) {
    setArea.classList.add("hidden");
    changeArea.classList.remove("hidden");
  } else {
    changeArea.classList.add("hidden");
    setArea.classList.remove("hidden");
  }
}

$("saveFirstPassBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const pass = $("firstPassInput").value;
  if (!pass) {
    $("firstPassMsg").textContent = "Hãy nhập mật khẩu hoặc chọn Bỏ qua";
    return;
  }
  const passHash = await sha256(pass);
  const updated = await DataService.updateMember(currentMemberId, m => ({ ...m, passHash, passwordPrompted: true }));
  if (updated) {
    successSound();
    renderFirstPasswordPrompt(updated);
    renderSecurityPanel(updated);
  }
});

$("skipFirstPassBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const updated = await DataService.updateMember(currentMemberId, m => ({ ...m, passwordPrompted: true }));
  if (updated) renderFirstPasswordPrompt(updated);
});

$("toggleSecurityBtn").addEventListener("click", () => $("securityBox").classList.toggle("hidden"));

$("setPassBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const pass = $("newPassInput").value;
  if (!pass) { $("securityMsg").textContent = "Vui lòng nhập mật khẩu mới"; return; }
  const passHash = await sha256(pass);
  const updated = await DataService.updateMember(currentMemberId, m => ({ ...m, passHash, passwordPrompted: true }));
  if (updated) {
    successSound();
    renderFirstPasswordPrompt(updated);
    renderSecurityPanel(updated);
    $("securityMsg").textContent = "Đã lưu mật khẩu mới thành công 🔐";
  }
});

$("changePassBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const oldPass = $("oldPassInput").value;
  const newPass = $("changePassInput").value;
  if (!oldPass || !newPass) { $("securityMsg").textContent = "Nhập đủ mật khẩu hiện tại và mật khẩu mới"; return; }
  const member = await DataService.findMemberById(currentMemberId);
  if (!member || (await sha256(oldPass)) !== member.passHash) {
    failSound();
    $("securityMsg").textContent = "Mật khẩu hiện tại chưa đúng";
    return;
  }
  const newHash = await sha256(newPass);
  const updated = await DataService.updateMember(currentMemberId, m => ({ ...m, passHash: newHash, passwordPrompted: true }));
  if (updated) {
    successSound();
    renderSecurityPanel(updated);
    $("securityMsg").textContent = "Đổi mật khẩu thành công 🔐";
  }
});

$("removePassBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const oldPass = $("oldPassInput").value;
  if (!oldPass) { $("securityMsg").textContent = "Nhập mật khẩu hiện tại để gỡ khóa"; return; }
  const member = await DataService.findMemberById(currentMemberId);
  if (!member || (await sha256(oldPass)) !== member.passHash) {
    failSound();
    $("securityMsg").textContent = "Mật khẩu hiện tại chưa đúng";
    return;
  }
  const updated = await DataService.updateMember(currentMemberId, m => ({ ...m, passHash: null, passwordPrompted: true }));
  if (updated) {
    successSound();
    renderSecurityPanel(updated);
    $("securityMsg").textContent = "Đã gỡ mật khẩu thành công";
  }
});

// ===== Chỉnh hồ sơ cá nhân thành viên (tên, ảnh, ảnh nền & 12 hiệu ứng đồng bộ) =====
function renderPaletteBar(palette) {
  const bar = $("bgPaletteBar");
  if (!palette) {
    bar.classList.add("hidden");
    return;
  }
  $("palDot1").style.setProperty("--dot-c", palette.primary);
  $("palDot2").style.setProperty("--dot-c", palette.accent);
  $("palDot3").style.setProperty("--dot-c", palette.secondary);
  bar.classList.remove("hidden");
}

function renderEffectPicker(selected) {
  document.querySelectorAll("#effectPicker .effect-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.effect === selected);
  });
}

function previewDraftTheme() {
  applyProfileTheme({
    bgColor: draftBgColor,
    bgImage: draftBgImage,
    bgPalette: draftBgPalette,
    effectStyle: draftEffectStyle,
    color: $("pColor").value
  });
}

function renderProfileEditor(member) {
  draftAvatar = member.avatar || "";
  draftBgColor = member.bgColor || "";
  draftBgImage = member.bgImage || "";
  draftBgPalette = member.bgPalette || null;
  draftEffectStyle = member.effectStyle || "auto";

  $("pDisplayName").value = member.displayName || "";
  $("pColor").value = safeColor(member.color);
  $("pColorHex").textContent = $("pColor").value;
  $("pBgColor").value = member.bgColor || "#0c2a60";
  $("pBio").value = member.text || "";
  $("pAvatarFile").value = "";
  $("pBgFile").value = "";
  $("clearAvatarBtn").classList.toggle("hidden", !draftAvatar);
  $("clearBgImgBtn").classList.toggle("hidden", !draftBgImage);
  renderPaletteBar(draftBgPalette);
  renderEffectPicker(draftEffectStyle);
  $("profileMsg").textContent = "";
}

let profileToastTimer = null;

$("toggleProfileBtn").addEventListener("click", async () => {
  const box = $("profileBox");
  const willOpen = box.classList.contains("hidden");
  box.classList.toggle("hidden", !willOpen);
  if (willOpen) {
    $("profileToast").classList.add("hidden");
  } else if (currentMemberId) {
    // Nếu đóng mà chưa bấm Lưu thì khôi phục giao diện đã lưu
    const saved = await DataService.findMemberById(currentMemberId);
    if (saved) {
      applyMemberIdentityUI(saved);
      renderProfileEditor(saved);
    }
  }
});
$("pColor").addEventListener("input", () => {
  $("pColorHex").textContent = $("pColor").value;
  previewDraftTheme();
});

$("pBgColor").addEventListener("input", () => {
  draftBgColor = $("pBgColor").value;
  previewDraftTheme();
});

$("resetBgBtn").addEventListener("click", () => {
  draftBgColor = "";
  $("pBgColor").value = "#0c2a60";
  previewDraftTheme();
  $("profileMsg").textContent = "Đã đặt lại màu nền mặc định, bấm Lưu để áp dụng ❄️";
});

$("pickBgImgBtn").addEventListener("click", () => $("pBgFile").click());

$("clearBgImgBtn").addEventListener("click", () => {
  draftBgImage = "";
  draftBgPalette = null;
  $("pBgFile").value = "";
  $("clearBgImgBtn").classList.add("hidden");
  renderPaletteBar(null);
  previewDraftTheme();
  $("profileMsg").textContent = "Đã gỡ ảnh nền, bấm Lưu để áp dụng";
});

// Tải ảnh nền bất kỳ từ máy, trích xuất bảng màu chủ đạo và đồng bộ hiệu ứng
$("pBgFile").addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      const max = 1200;
      const scale = Math.min(max / img.width, max / img.height, 1);
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);

      draftBgImage = cv.toDataURL("image/jpeg", 0.78);
      draftBgPalette = extractImagePalette(img);
      $("pColor").value = draftBgPalette.accent;
      $("pColorHex").textContent = draftBgPalette.accent;
      $("clearBgImgBtn").classList.remove("hidden");
      renderPaletteBar(draftBgPalette);
      previewDraftTheme();
      $("profileMsg").textContent = "Đã đồng bộ màu & hiệu ứng theo ảnh nền! Bấm Lưu để ghi nhớ 🎨";
    };
    img.src = String(reader.result || "");
  };
  reader.readAsDataURL(file);
});

$("effectPicker").addEventListener("click", e => {
  const btn = e.target.closest(".effect-chip[data-effect]");
  if (!btn) return;
  draftEffectStyle = btn.dataset.effect;
  renderEffectPicker(draftEffectStyle);
  previewDraftTheme();
});

$("pickAvatarBtn").addEventListener("click", () => $("pAvatarFile").click());

$("clearAvatarBtn").addEventListener("click", () => {
  draftAvatar = "";
  $("pAvatarFile").value = "";
  $("clearAvatarBtn").classList.add("hidden");
  $("profileMsg").textContent = "Đã gỡ ảnh đại diện, bấm Lưu thay đổi hồ sơ để áp dụng";
});

// Nén ảnh đại diện tải lên từ điện thoại về kích thước gọn nhẹ cho localStorage
$("pAvatarFile").addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      const max = 200;
      const scale = Math.min(max / img.width, max / img.height, 1);
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      draftAvatar = cv.toDataURL("image/jpeg", 0.78);
      $("clearAvatarBtn").classList.remove("hidden");
      $("profileMsg").textContent = "Đã chọn ảnh từ máy, bấm Lưu thay đổi hồ sơ để áp dụng 📷";
    };
    img.src = String(reader.result || "");
  };
  reader.readAsDataURL(file);
});

$("saveProfileBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const member = await DataService.findMemberById(currentMemberId);
  if (!member) return;

  const nextName = $("pDisplayName").value.trim();
  const nextColor = safeColor($("pColor").value);
  const nextBio = $("pBio").value.trim();

  if (!nextName) {
    $("profileMsg").textContent = "Vui lòng nhập tên hiển thị của bạn";
    return;
  }
  if (!nextBio) {
    $("profileMsg").textContent = "Lời giới thiệu không nên để trống";
    return;
  }

  try {
    const updated = await DataService.updateMember(currentMemberId, m => ({
      ...m,
      displayName: nextName,
      color: nextColor,
      bgColor: draftBgColor,
      bgImage: draftBgImage,
      bgPalette: draftBgPalette,
      effectStyle: draftEffectStyle,
      text: nextBio,
      avatar: draftAvatar
    }));

    if (updated) {
      successSound();
      applyMemberIdentityUI(updated);
      $("intro").textContent = updated.text;
      renderProfileEditor(updated);
      await refreshSocialViews();

      // Thoát chế độ chỉnh hồ sơ và hiển thị thông báo lưu thành công
      $("profileBox").classList.add("hidden");
      const toast = $("profileToast");
      toast.textContent = "✅ Lưu hồ sơ thành công!";
      toast.classList.remove("hidden");
      if (profileToastTimer) clearTimeout(profileToastTimer);
      profileToastTimer = setTimeout(() => toast.classList.add("hidden"), 4500);
      $("profileSection").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  } catch (err) {
    $("profileMsg").textContent = err && err.message === "QUOTA_EXCEEDED"
      ? "Bộ nhớ trình duyệt đã đầy, hãy chọn ảnh nhẹ hơn hoặc gỡ bớt ảnh cũ ⚠️"
      : "Không thể lưu thay đổi hồ sơ ❌";
  }
});

// ===== Thông báo kết bạn 2 chiều =====
function renderNotifications(me, list) {
  const section = $("notifySection");
  const box = $("notifyList");
  box.innerHTML = "";
  let total = 0;

  // 1. Lời mời kết bạn đến
  me.incomingRequests.forEach(senderId => {
    const sender = list.find(m => m.id === senderId && m.active);
    if (!sender) return;
    total++;

    const card = document.createElement("div");
    card.className = "notify-item";

    const text = document.createElement("p");
    text.className = "item-name";
    text.textContent = `👋 ${getPublicName(sender)} muốn kết bạn với bạn`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.dataset.notifyAct = "accept";
    acceptBtn.dataset.targetId = sender.id;
    acceptBtn.textContent = "✅ Chấp nhận";

    const rejectBtn = document.createElement("button");
    rejectBtn.type = "button";
    rejectBtn.className = "btn-danger";
    rejectBtn.dataset.notifyAct = "reject";
    rejectBtn.dataset.targetId = sender.id;
    rejectBtn.textContent = "❌ Từ chối";

    actions.append(acceptBtn, rejectBtn);
    card.append(text, actions);
    box.appendChild(card);
  });

  // 2. Thông báo lời mời đã gửi đang chờ đối phương chấp nhận
  me.outgoingRequests.forEach(targetId => {
    const target = list.find(m => m.id === targetId && m.active);
    if (!target) return;
    total++;

    const card = document.createElement("div");
    card.className = "notify-item";

    const row = document.createElement("div");
    row.className = "item-head";

    const text = document.createElement("span");
    text.className = "item-sub";
    text.textContent = `⏳ Đã gửi kết bạn tới ${getPublicName(target)} — đang chờ đối phương chấp nhận.`;

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn-ghost btn-compact";
    cancelBtn.dataset.notifyAct = "cancel";
    cancelBtn.dataset.targetId = target.id;
    cancelBtn.textContent = "Hủy";

    row.append(text, cancelBtn);
    card.appendChild(row);
    box.appendChild(card);
  });

  // 3. Tin vui đã được chấp nhận hoặc duyệt tên
  me.notifications.forEach(n => {
    total++;
    const card = document.createElement("div");
    card.className = "notify-item";

    const row = document.createElement("div");
    row.className = "item-head";

    const text = document.createElement("span");
    text.className = "item-sub";
    text.textContent = n.text;

    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = "btn-ghost btn-compact";
    okBtn.dataset.notifyAct = "dismiss";
    okBtn.dataset.notifyId = n.id;
    okBtn.textContent = "Đã xem";

    row.append(text, okBtn);
    card.appendChild(row);
    box.appendChild(card);
  });

  section.classList.toggle("hidden", total === 0);
}

$("notifyList").addEventListener("click", async e => {
  const btn = e.target.closest("button[data-notify-act]");
  if (!btn || !currentMemberId) return;
  const act = btn.dataset.notifyAct;

  if (act === "accept" || act === "reject") {
    const res = await DataService.respondFriendRequest(currentMemberId, btn.dataset.targetId, act === "accept");
    if (res.ok) {
      if (res.accepted) {
        successSound();
        launchCelebration("spark");
        $("friendToast").textContent = "Hai bạn đã trở thành bạn bè 🤝";
      }
      await refreshSocialViews();
    }
  } else if (act === "cancel") {
    await DataService.cancelFriendRequest(currentMemberId, btn.dataset.targetId);
    await refreshSocialViews();
  } else if (act === "dismiss") {
    await DataService.dismissNotification(currentMemberId, btn.dataset.notifyId);
    await refreshSocialViews();
  }
});

// ===== Tách riêng 3 danh sách: Bạn bè, Danh sách chờ & Gợi ý kết bạn =====
function buildFriendCard(other, me) {
  const isFriend = me.friends.includes(other.id);
  const isOutgoing = me.outgoingRequests.includes(other.id);
  const isIncoming = me.incomingRequests.includes(other.id);
  const targetName = getPublicName(other);

  const card = document.createElement("div");
  card.className = "friend-item";

  const head = document.createElement("div");
  head.className = "item-head";

  const identity = document.createElement("div");
  identity.className = "item-identity";

  const dot = document.createElement("span");
  dot.className = "color-dot";
  dot.style.setProperty("--dot-c", safeColor(other.color));

  const name = document.createElement("span");
  name.className = "item-name";
  name.textContent = (other.isAdmin ? "👑 " : "") + targetName;

  identity.append(dot, name);
  head.appendChild(identity);

  if (isFriend) {
    const badge = document.createElement("span");
    badge.className = "badge-friend";
    badge.textContent = "Đã kết bạn";
    head.appendChild(badge);
  } else if (isOutgoing) {
    const badge = document.createElement("span");
    badge.className = "badge-pending";
    badge.textContent = "⏳ Chờ chấp nhận";
    head.appendChild(badge);
  } else if (isIncoming) {
    const badge = document.createElement("span");
    badge.className = "badge-pending";
    badge.textContent = "🔔 Muốn kết bạn";
    head.appendChild(badge);
  }

  const preview = document.createElement("p");
  preview.className = "item-sub";
  preview.textContent = other.text || "Chúc bạn mùa Giáng Sinh an lành!";

  const actions = document.createElement("div");
  actions.className = "actions";

  if (isFriend) {
    const gifted = me.sentGiftsTo.includes(other.id);
    const hearted = me.sentHeartsTo.includes(other.id);

    const giftBtn = document.createElement("button");
    giftBtn.type = "button";
    giftBtn.dataset.friendAct = "gift";
    giftBtn.dataset.targetId = other.id;
    giftBtn.disabled = gifted;
    giftBtn.textContent = gifted ? "✓ Đã tặng quà (1/1)" : "🎁 Tặng quà";

    const heartBtn = document.createElement("button");
    heartBtn.type = "button";
    heartBtn.className = "btn-danger";
    heartBtn.dataset.friendAct = "heart";
    heartBtn.dataset.targetId = other.id;
    heartBtn.disabled = hearted;
    heartBtn.textContent = hearted ? "✓ Đã thả tim (1/1)" : "❤️ Thả tim";

    actions.append(giftBtn, heartBtn);
  } else if (isOutgoing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn-ghost";
    cancelBtn.dataset.friendAct = "cancel";
    cancelBtn.dataset.targetId = other.id;
    cancelBtn.textContent = "⏳ Đang chờ · Hủy lời mời";
    actions.appendChild(cancelBtn);
  } else if (isIncoming) {
    const acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.dataset.friendAct = "accept";
    acceptBtn.dataset.targetId = other.id;
    acceptBtn.textContent = "✅ Chấp nhận";

    const rejectBtn = document.createElement("button");
    rejectBtn.type = "button";
    rejectBtn.className = "btn-danger";
    rejectBtn.dataset.friendAct = "reject";
    rejectBtn.dataset.targetId = other.id;
    rejectBtn.textContent = "❌ Từ chối";
    actions.append(acceptBtn, rejectBtn);
  } else {
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.dataset.friendAct = "connect";
    addBtn.dataset.targetId = other.id;
    addBtn.textContent = "🤝 Kết bạn";
    actions.appendChild(addBtn);
  }

  card.append(head, preview, actions);
  return card;
}

function fillSectionList(boxId, items, me, emptyText) {
  const box = $(boxId);
  box.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "panel-desc";
    empty.textContent = emptyText;
    box.appendChild(empty);
    return;
  }
  items.forEach(other => box.appendChild(buildFriendCard(other, me)));
}

// Chuyển tab lọc giữa 4 mục cộng đồng
const SOCIAL_SECTION_MAP = {
  friends: "myFriendsSection",
  pending: "pendingFriendSection",
  suggest: "suggestFriendSection",
  rank: "leaderboardSection"
};

$("socialTabs").addEventListener("click", e => {
  const tab = e.target.closest(".hub-tab[data-social-tab]");
  if (!tab) return;
  const key = tab.dataset.socialTab;
  document.querySelectorAll(".hub-tab[data-social-tab]").forEach(b => b.classList.toggle("active", b === tab));
  Object.entries(SOCIAL_SECTION_MAP).forEach(([k, secId]) => {
    $(secId).classList.toggle("hidden", key !== "all" && key !== k);
  });
});

function renderFriendSuggestions(me, list) {
  const others = list.filter(m => m.id !== me.id && m.active);
  const friends = others.filter(o => me.friends.includes(o.id));
  const pending = others.filter(o => !me.friends.includes(o.id) && (me.outgoingRequests.includes(o.id) || me.incomingRequests.includes(o.id)));
  const suggestions = others.filter(o => !me.friends.includes(o.id) && !me.outgoingRequests.includes(o.id) && !me.incomingRequests.includes(o.id));

  $("countFriends").textContent = `${friends.length} người`;
  $("countPending").textContent = `${pending.length} chờ`;
  $("countSuggest").textContent = `${suggestions.length} gợi ý`;

  fillSectionList("myFriendsList", friends, me, "Bạn chưa kết bạn với ai. Hãy gửi lời mời ở mục Gợi ý kết bạn bên dưới!");
  fillSectionList("pendingFriendList", pending, me, "Không có lời mời kết bạn nào đang chờ.");
  fillSectionList("suggestFriendList", suggestions, me, "Không còn thành viên mới nào để gợi ý.");
}

resultCard.addEventListener("click", async e => {
  const btn = e.target.closest("button[data-friend-act]");
  if (!btn || !currentMemberId) return;

  const act = btn.dataset.friendAct;
  const targetId = btn.dataset.targetId;
  const target = await DataService.findMemberById(targetId);
  const targetName = target ? getPublicName(target) : "bạn bè";
  const toast = $("friendToast");

  if (act === "connect") {
    const res = await DataService.sendFriendRequest(currentMemberId, targetId);
    if (res.ok) {
      bellOrSuccess(res.accepted);
      toast.textContent = res.accepted
        ? `Hai bạn đã trở thành bạn bè 🤝`
        : `Đã gửi lời mời kết bạn tới ${targetName} — chuyển sang Danh sách chờ ⏳`;
      await refreshSocialViews();
    }
  } else if (act === "cancel") {
    await DataService.cancelFriendRequest(currentMemberId, targetId);
    toast.textContent = `Đã hủy lời mời kết bạn với ${targetName}`;
    await refreshSocialViews();
  } else if (act === "accept" || act === "reject") {
    const res = await DataService.respondFriendRequest(currentMemberId, targetId, act === "accept");
    if (res.ok && res.accepted) {
      successSound();
      launchCelebration("spark");
      toast.textContent = `Đã chấp nhận kết bạn với ${targetName} 🤝`;
    }
    await refreshSocialViews();
  } else if (act === "gift") {
    if (await DataService.sendGift(currentMemberId, targetId)) {
      giftSound();
      launchCelebration("spark");
      toast.textContent = `Đã gửi 1 hộp quà Noel tới ${targetName} 🎁`;
      await refreshSocialViews();
    }
  } else if (act === "heart") {
    if (await DataService.sendHeart(currentMemberId, targetId)) {
      heartSound();
      launchCelebration("spark");
      toast.textContent = `Đã thả 1 lượt tim cho ${targetName} ❤️`;
      await refreshSocialViews();
    }
  }
});

function bellOrSuccess(accepted) {
  if (accepted) {
    successSound();
    launchCelebration("spark");
  } else {
    bells();
  }
}

// ===== Mini-game 1 & 2: Mở Hộp Quà Bí Ẩn + Lật Thẻ Bài 3x4 =====
document.querySelectorAll(".tab-btn[data-game-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.gameTab;
    document.querySelectorAll(".tab-btn[data-game-tab]").forEach(b => b.classList.toggle("active", b === tab));
    $("mysteryGameBox").classList.toggle("hidden", key !== "mystery");
    $("memoryGameBox").classList.toggle("hidden", key !== "memory");
  });
});

function renderGamesState(member) {
  $("mysteryTurns").textContent = member.dailyGames.mysteryLeft;
  $("memoryTurns").textContent = member.dailyGames.memoryLeft;

  document.querySelectorAll(".mystery-box").forEach(b => {
    b.disabled = member.dailyGames.mysteryLeft <= 0;
    b.classList.remove("opened");
  });

  if (!memoryState.active) {
    $("memoryMoves").textContent = "0";
    $("memoryGrid").innerHTML = "";
    $("startMemoryBtn").disabled = member.dailyGames.memoryLeft <= 0;
  }
}

$("mysteryGrid").addEventListener("click", async e => {
  const boxBtn = e.target.closest(".mystery-box");
  if (!boxBtn || !currentMemberId || boxBtn.disabled) return;

  const member = await DataService.findMemberById(currentMemberId);
  if (!member || member.dailyGames.mysteryLeft <= 0) {
    $("mysteryResult").textContent = "Hết lượt mở hộp quà hôm nay rồi ❄️";
    return;
  }

  const rewards = [15, 20, 25, 35];
  const bonus = rewards[Math.floor(Math.random() * rewards.length)];

  const updated = await DataService.updateMember(currentMemberId, m => ({
    ...m,
    gamePoints: m.gamePoints + bonus,
    dailyGames: { ...m.dailyGames, mysteryLeft: Math.max(0, m.dailyGames.mysteryLeft - 1) }
  }));

  if (updated) {
    giftSound();
    launchCelebration("spark");
    renderGamesState(updated);
    boxBtn.classList.add("opened");
    $("mysteryResult").textContent = `🎉 Mở hộp nhận +${bonus} điểm leo hạng!`;
    await refreshSocialViews();
  }
});

// Trò 2: Lật thẻ bài 3x4 (6 cặp biểu tượng mùa đông)
$("startMemoryBtn").addEventListener("click", async () => {
  if (!currentMemberId) return;
  const member = await DataService.findMemberById(currentMemberId);
  if (!member || member.dailyGames.memoryLeft <= 0) {
    $("memoryResult").textContent = "Bạn đã hết lượt chơi Lật Thẻ hôm nay ❄️";
    return;
  }

  const updated = await DataService.updateMember(currentMemberId, m => ({
    ...m,
    dailyGames: { ...m.dailyGames, memoryLeft: Math.max(0, m.dailyGames.memoryLeft - 1) }
  }));
  if (!updated) return;

  const pairs = [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS];
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  memoryState.active = true;
  memoryState.deck = pairs;
  memoryState.flipped = [];
  memoryState.matchedCount = 0;
  memoryState.moves = 0;
  memoryState.locked = false;

  $("memoryTurns").textContent = updated.dailyGames.memoryLeft;
  $("memoryMoves").textContent = "0";
  $("memoryResult").textContent = "Tìm đủ 6 cặp biểu tượng giống nhau!";
  $("startMemoryBtn").disabled = true;

  const grid = $("memoryGrid");
  grid.innerHTML = "";
  pairs.forEach((sym, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mem-card";
    card.dataset.cardIdx = String(idx);
    card.textContent = "❄️";
    grid.appendChild(card);
  });
});

$("memoryGrid").addEventListener("click", async e => {
  const card = e.target.closest(".mem-card");
  if (!card || !memoryState.active || memoryState.locked) return;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

  const idx = Number(card.dataset.cardIdx);
  card.classList.add("flipped");
  card.textContent = memoryState.deck[idx];
  tone(960, 0, 0.08, "sine", 0.05);

  memoryState.flipped.push({ idx, card });
  if (memoryState.flipped.length < 2) return;

  memoryState.moves += 1;
  $("memoryMoves").textContent = String(memoryState.moves);
  const [a, b] = memoryState.flipped;

  if (memoryState.deck[a.idx] === memoryState.deck[b.idx]) {
    a.card.classList.add("matched");
    b.card.classList.add("matched");
    memoryState.matchedCount += 1;
    memoryState.flipped = [];
    heartSound();

    if (memoryState.matchedCount === MEMORY_SYMBOLS.length) {
      memoryState.active = false;
      const bonus = memoryState.moves <= 10 ? 50 : 40;
      const updated = await DataService.updateMember(currentMemberId, m => ({
        ...m,
        gamePoints: m.gamePoints + bonus
      }));
      successSound();
      launchCelebration("full");
      $("memoryResult").textContent = `🏆 Hoàn thành sau ${memoryState.moves} lần lật! +${bonus} điểm leo hạng!`;
      if (updated) $("startMemoryBtn").disabled = updated.dailyGames.memoryLeft <= 0;
      await refreshSocialViews();
    }
  } else {
    memoryState.locked = true;
    setTimeout(() => {
      a.card.classList.remove("flipped");
      b.card.classList.remove("flipped");
      a.card.textContent = "❄️";
      b.card.textContent = "❄️";
      memoryState.flipped = [];
      memoryState.locked = false;
    }, 620);
  }
});

// ===== Bảng xếp hạng Leo Hạng (Top 1 nhận quà sự kiện) =====
function renderLeaderboard(me, list) {
  const box = $("leaderboardList");
  box.innerHTML = "";

  const ranked = list
    .filter(m => m.active)
    .map(m => ({ member: m, score: computeScore(m) }))
    .sort((a, b) => b.score - a.score || (b.member.giftsReceived + b.member.heartsReceived) - (a.member.giftsReceived + a.member.heartsReceived));

  const myPos = ranked.findIndex(r => r.member.id === me.id);
  $("countRank").textContent = myPos >= 0 ? `Hạng #${myPos + 1}/${ranked.length}` : `${ranked.length} người`;

  ranked.forEach(({ member, score }, idx) => {
    const row = document.createElement("div");
    row.className = "rank-item" + (idx === 0 ? " rank-top1" : "");

    const left = document.createElement("div");
    left.className = "rank-left";

    const pos = document.createElement("span");
    pos.className = "rank-pos";
    pos.textContent = idx === 0 ? "👑" : `#${idx + 1}`;

    const dot = document.createElement("span");
    dot.className = "color-dot";
    dot.style.setProperty("--dot-c", safeColor(member.color));

    const name = document.createElement("span");
    name.className = "item-name";
    name.textContent = (member.isAdmin ? "👑 " : "") + getPublicName(member) + (member.id === me.id ? " (Bạn)" : "") + (idx === 0 ? " · Quà Top 1" : "");

    left.append(pos, dot, name);

    const sc = document.createElement("span");
    sc.className = "rank-score";
    sc.textContent = `${score} đ`;

    row.append(left, sc);
    box.appendChild(row);
  });
}

// ===== Quản trị thành viên, chủ đề 4 mùa & duyệt người mới (Admin) =====
let activeAdminSeason = (SITE_THEMES[DataService.getSiteTheme()] || SITE_THEMES.dong_1).season;

function renderSiteThemePicker() {
  const currentId = DataService.getSiteTheme();
  document.querySelectorAll("#seasonTabs .season-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.season === activeAdminSeason);
  });

  const grid = $("seasonThemeGrid");
  grid.innerHTML = "";
  Object.entries(SITE_THEMES)
    .filter(([, t]) => t.season === activeAdminSeason)
    .forEach(([id, t]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-card" + (id === currentId ? " active" : "");
      btn.dataset.themeId = id;

      const top = document.createElement("div");
      top.className = "theme-card-top";

      const icon = document.createElement("span");
      icon.textContent = t.icon;

      const swatch = document.createElement("span");
      swatch.className = "theme-swatch";
      swatch.style.setProperty("--sw-1", t.sky[0]);
      swatch.style.setProperty("--sw-2", t.btn[2] || t.btn[1]);

      top.append(icon, swatch);

      const label = document.createElement("span");
      label.className = "theme-name";
      label.textContent = t.name + (id === currentId ? " ✓" : "");

      btn.append(top, label);
      grid.appendChild(btn);
    });
}

$("seasonTabs").addEventListener("click", e => {
  const tab = e.target.closest(".season-tab[data-season]");
  if (!tab) return;
  activeAdminSeason = tab.dataset.season;
  renderSiteThemePicker();
});

$("seasonThemeGrid").addEventListener("click", e => {
  const card = e.target.closest(".theme-card[data-theme-id]");
  if (!card) return;
  const id = card.dataset.themeId;
  DataService.setSiteTheme(id);
  applySiteTheme(id);
  renderSiteThemePicker();
  bells();
  $("adminToast").textContent = `Đã đổi chủ đề trang web: ${SITE_THEMES[id].icon} ${SITE_THEMES[id].name}`;
});

// ===== Đổi biểu tượng đầu trang từ thư mục images/ (Role Admin) =====
function resolveImagesPath(raw) {
  const s = String(raw || "").trim().replace(/\\/g, "/");
  if (!s) return DEFAULT_SITE_CREST;
  if (s.startsWith("data:") || s.startsWith("http://") || s.startsWith("https://")) return s;
  if (s.startsWith("./images/")) return s;
  if (s.startsWith("images/")) return `./${s}`;
  return `./images/${s.replace(/^\.?\//, "")}`;
}

function bindCrestImage(imgEl, fallbackEl, src) {
  if (!imgEl || !fallbackEl) return;
  if (!src) {
    imgEl.classList.add("hidden");
    fallbackEl.classList.remove("hidden");
    return;
  }
  imgEl.onload = () => {
    imgEl.classList.remove("hidden");
    fallbackEl.classList.add("hidden");
  };
  imgEl.onerror = () => {
    imgEl.classList.add("hidden");
    fallbackEl.classList.remove("hidden");
  };
  imgEl.src = src;
}

function applySiteCrest(src) {
  const resolved = resolveImagesPath(src);
  bindCrestImage($("siteCrestImg"), $("siteCrestFallback"), resolved);
  bindCrestImage($("adminCrestImg"), $("adminCrestFallback"), resolved);

  const input = $("crestFileName");
  if (input) {
    input.value = resolved.startsWith("data:") ? "" : resolved.replace(/^\.\/images\//, "");
  }
}

$("saveCrestBtn").addEventListener("click", () => {
  const raw = $("crestFileName").value.trim();
  if (!raw) {
    $("adminToast").textContent = "Hãy nhập tên ảnh trong thư mục images/ (vd: logo.png)";
    return;
  }
  const resolved = resolveImagesPath(raw);
  const probe = new Image();
  probe.onload = () => {
    DataService.setSiteCrest(resolved);
    applySiteCrest(resolved);
    successSound();
    $("adminToast").textContent = `Đã đổi biểu tượng thành ${resolved} 🛡️`;
  };
  probe.onerror = () => {
    failSound();
    $("adminToast").textContent = `Không tìm thấy file "${resolved}" trong thư mục images/ ❌`;
  };
  probe.src = resolved;
});

$("pickCrestBtn").addEventListener("click", () => $("crestFileInput").click());

$("crestFileInput").addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      const max = 200;
      const scale = Math.min(max / img.width, max / img.height, 1);
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      const dataUrl = cv.toDataURL("image/png");
      DataService.setSiteCrest(dataUrl);
      applySiteCrest(dataUrl);
      successSound();
      $("adminToast").textContent = "Đã cập nhật biểu tượng mới 🛡️";
    };
    img.src = String(reader.result || "");
  };
  reader.readAsDataURL(file);
  $("crestFileInput").value = "";
});

$("resetCrestBtn").addEventListener("click", () => {
  DataService.setSiteCrest(DEFAULT_SITE_CREST);
  applySiteCrest(DEFAULT_SITE_CREST);
  bells();
  $("adminToast").textContent = "Đã khôi phục biểu tượng mặc định trong images/ 🛡️";
});

async function enterAdmin() {
  isAdminSession = true;
  applyProfileTheme({});
  applySiteTheme(DataService.getSiteTheme());
  applySiteCrest(DataService.getSiteCrest());
  if (adminTypedName) {
    await DataService.updateMember("admin", m => ({
      ...m,
      realName: m.realName || adminTypedName
    }));
  }
  successSound();
  showOnly(adminCard);
  $("adminToast").textContent = "";
  closeMemberForm();
  renderSiteThemePicker();
  await renderAdminViews();
}

$("enterAdminMemberBtn").addEventListener("click", async () => {
  if (!isAdminSession) return;
  await showMember("admin", adminTypedName);
});

$("backToAdminBtn").addEventListener("click", async () => {
  if (!isAdminSession) return;
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
  memoryState.active = false;
  await enterAdmin();
});

$("logoutBtn").addEventListener("click", () => location.reload());

async function renderAdminViews() {
  const [list, joinReqs] = await Promise.all([
    DataService.getMembers(),
    DataService.getJoinRequests()
  ]);
  renderPendingJoins(joinReqs);
  renderMembers(list);
}

function renderPendingJoins(reqs) {
  const section = $("pendingJoinSection");
  const box = $("pendingJoinList");
  box.innerHTML = "";

  section.classList.toggle("hidden", reqs.length === 0);
  reqs.forEach(r => {
    const card = document.createElement("div");
    card.className = "notify-item";

    const text = document.createElement("p");
    text.className = "item-name";
    text.textContent = `🆕 "${r.displayName}" đang xin mở cổng băng`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const approveBtn = document.createElement("button");
    approveBtn.type = "button";
    approveBtn.dataset.joinAct = "approve";
    approveBtn.dataset.id = r.id;
    approveBtn.textContent = "✅ Duyệt mở cổng";

    const rejectBtn = document.createElement("button");
    rejectBtn.type = "button";
    rejectBtn.className = "btn-danger";
    rejectBtn.dataset.joinAct = "reject";
    rejectBtn.dataset.id = r.id;
    rejectBtn.textContent = "❌ Từ chối";

    actions.append(approveBtn, rejectBtn);
    card.append(text, actions);
    box.appendChild(card);
  });
}

$("pendingJoinList").addEventListener("click", async e => {
  const btn = e.target.closest("button[data-join-act]");
  if (!btn) return;
  const approve = btn.dataset.joinAct === "approve";
  if (await DataService.resolveJoinRequest(btn.dataset.id, approve)) {
    $("adminToast").textContent = approve
      ? "Đã duyệt thành viên mới vào cổng băng ✅"
      : "Đã từ chối yêu cầu mở cổng";
    await renderAdminViews();
  }
});

function renderMembers(list) {
  const box = $("memberList");
  box.innerHTML = "";
  const regularMembers = list.filter(m => !m.isAdmin);

  if (!regularMembers.length) {
    const empty = document.createElement("p");
    empty.className = "sub";
    empty.textContent = "Chưa có thành viên nào";
    box.appendChild(empty);
    return;
  }

  regularMembers.forEach(m => {
    const item = document.createElement("div");
    item.className = "member-item";

    const head = document.createElement("div");
    head.className = "item-head";

    const identity = document.createElement("div");
    identity.className = "item-identity";

    const dot = document.createElement("span");
    dot.className = "color-dot";
    dot.style.setProperty("--dot-c", safeColor(m.color));

    const label = document.createElement("span");
    label.className = "item-name";
    const adminName = m.realName || m.displayName || "Chưa rõ tên thật (chờ đăng nhập hoặc bấm Sửa)";
    label.textContent = `${adminName}${m.active ? "" : " (đang tắt)"}`;

    identity.append(dot, label);

    const stats = document.createElement("span");
    stats.className = "item-sub";
    stats.textContent = `🏆 ${computeScore(m)}đ · 🎁 ${m.giftsReceived} · ❤️ ${m.heartsReceived}`;

    head.append(identity, stats);

    const meta = document.createElement("p");
    meta.className = "item-sub";
    const nickPart = m.displayName && m.realName && m.displayName !== m.realName ? `Tên hiển thị: ${m.displayName} · ` : "";
    const passPart = m.passHash ? "🔐 Đã đặt mật khẩu" : "🔓 Chưa đặt mật khẩu";
    meta.textContent = `${nickPart}${passPart}`;

    const preview = document.createElement("p");
    preview.className = "item-sub";
    preview.textContent = m.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "btn-ghost";
    toggleBtn.dataset.act = "toggle";
    toggleBtn.dataset.id = m.id;
    toggleBtn.textContent = m.active ? "Tắt" : "Bật";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.dataset.act = "edit";
    editBtn.dataset.id = m.id;
    editBtn.textContent = "Sửa";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.dataset.act = "del";
    delBtn.dataset.id = m.id;
    delBtn.textContent = "Xóa";

    actions.append(toggleBtn, editBtn, delBtn);
    item.append(head, meta, preview, actions);
    box.appendChild(item);
  });
}

let adminDraftBgImage = "";
let adminDraftBgPalette = null;

function updateAdminMemberBgStatus() {
  const hasCustom = Boolean(adminDraftBgImage);
  $("fClearBgBtn").classList.toggle("hidden", !hasCustom);
  $("fBgStatus").textContent = hasCustom
    ? "Đã gắn ảnh nền riêng cho thành viên (tự đồng bộ màu & hiệu ứng) 🖼️"
    : "Đang dùng nền mặc định của chủ đề web";
}

function openMemberForm(member = null) {
  editingMemberId = member ? member.id : null;
  adminDraftBgImage = member ? (member.bgImage || "") : "";
  adminDraftBgPalette = member ? (member.bgPalette || null) : null;
  $("formTitle").textContent = member ? "Sửa thông tin thành viên" : "Thêm thành viên mới";
  $("fName").value = member ? member.realName : "";
  $("fName").placeholder = member ? "Nhập hoặc sửa họ tên thật của thành viên" : "Nhập họ và tên đầy đủ";
  $("fDisplayName").value = member ? member.displayName : "";
  $("fColor").value = member ? safeColor(member.color) : "#2ee6a8";
  $("fColorHex").textContent = $("fColor").value;
  $("fText").value = member ? member.text : "Chào mừng bạn đến với Lễ Hội Tuyết Hừng Đông 🎄";
  $("fBgFile").value = "";
  $("fActive").checked = member ? member.active : true;
  $("formMsg").textContent = "";
  updateAdminMemberBgStatus();
  $("memberFormBox").classList.remove("hidden");
  $("memberFormBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeMemberForm() {
  editingMemberId = null;
  adminDraftBgImage = "";
  adminDraftBgPalette = null;
  $("fName").value = "";
  $("fDisplayName").value = "";
  $("fBgFile").value = "";
  $("formMsg").textContent = "";
  $("memberFormBox").classList.add("hidden");
}

$("fColor").addEventListener("input", () => { $("fColorHex").textContent = $("fColor").value; });
$("addMemberBtn").addEventListener("click", () => openMemberForm(null));
$("cancelMemberBtn").addEventListener("click", closeMemberForm);

$("fPickBgBtn").addEventListener("click", () => $("fBgFile").click());

$("fClearBgBtn").addEventListener("click", () => {
  adminDraftBgImage = "";
  adminDraftBgPalette = null;
  $("fBgFile").value = "";
  updateAdminMemberBgStatus();
});

$("fBgFile").addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      const max = 1200;
      const scale = Math.min(max / img.width, max / img.height, 1);
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      adminDraftBgImage = cv.toDataURL("image/jpeg", 0.78);
      adminDraftBgPalette = extractImagePalette(img);
      updateAdminMemberBgStatus();
    };
    img.src = String(reader.result || "");
  };
  reader.readAsDataURL(file);
});

$("saveMemberBtn").addEventListener("click", async () => {
  const typedReal = formatTypedName($("fName").value);
  const rawName = normalizeName($("fName").value);
  const displayName = $("fDisplayName").value.trim() || typedReal;
  const text = $("fText").value.trim();
  const color = safeColor($("fColor").value);
  const active = $("fActive").checked;
  const list = await DataService.getMembers();

  if (!editingMemberId && !rawName) {
    $("formMsg").textContent = "Vui lòng nhập họ và tên đăng nhập";
    return;
  }
  if (!text) {
    $("formMsg").textContent = "Vui lòng nhập câu chào riêng";
    return;
  }

  let newHash = null;
  if (rawName) {
    newHash = await sha256(rawName);
    if (newHash === ADMIN_HASH) {
      $("formMsg").textContent = "Tên này trùng với tài khoản Admin";
      return;
    }
    if (list.some(m => m.nameHash === newHash && m.id !== editingMemberId)) {
      $("formMsg").textContent = "Thành viên này đã tồn tại trong hệ thống";
      return;
    }
  }

  if (editingMemberId) {
    const idx = list.findIndex(m => m.id === editingMemberId);
    if (idx === -1) return;
    list[idx] = normalizeMember({
      ...list[idx],
      nameHash: newHash || list[idx].nameHash,
      realName: typedReal || list[idx].realName,
      displayName: $("fDisplayName").value.trim() || list[idx].displayName || typedReal,
      color,
      bgImage: adminDraftBgImage,
      bgPalette: adminDraftBgPalette,
      bgColor: adminDraftBgImage ? "" : list[idx].bgColor,
      text,
      active
    });
    $("adminToast").textContent = "Đã cập nhật thành viên ❄️";
  } else {
    list.push(normalizeMember({
      id: "m" + Date.now(),
      nameHash: newHash,
      realName: typedReal,
      displayName,
      color,
      bgImage: adminDraftBgImage,
      bgPalette: adminDraftBgPalette,
      text,
      active
    }));
    await DataService.removeJoinRequestByHash(newHash);
    $("adminToast").textContent = "Đã thêm thành viên mới (lưu băm SHA-256) 🎄";
  }

  try {
    await DataService.saveMembers(list);
    closeMemberForm();
    await renderAdminViews();
  } catch (err) {
    $("formMsg").textContent = err && err.message === "QUOTA_EXCEEDED"
      ? "Bộ nhớ trình duyệt đã đầy, hãy dùng ảnh nhẹ hơn hoặc chọn nền mặc định ⚠️"
      : "Không thể lưu thành viên ❌";
  }
});

function askConfirm({ title = "Xác nhận", message = "", okText = "Xác nhận", cancelText = "Giữ lại" }) {
  const modal = $("confirmModal");
  $("confirmTitle").textContent = title;
  $("confirmText").textContent = message;
  $("confirmOkBtn").textContent = okText;
  $("confirmCancelBtn").textContent = cancelText;
  modal.classList.remove("hidden");

  return new Promise(resolve => {
    const close = result => {
      modal.classList.add("hidden");
      $("confirmOkBtn").removeEventListener("click", onOk);
      $("confirmCancelBtn").removeEventListener("click", onCancel);
      modal.removeEventListener("click", onBackdrop);
      document.removeEventListener("keydown", onKey);
      resolve(result);
    };
    const onOk = () => close(true);
    const onCancel = () => close(false);
    const onBackdrop = e => { if (e.target === modal) close(false); };
    const onKey = e => { if (e.key === "Escape") close(false); };

    $("confirmOkBtn").addEventListener("click", onOk);
    $("confirmCancelBtn").addEventListener("click", onCancel);
    modal.addEventListener("click", onBackdrop);
    document.addEventListener("keydown", onKey);
    $("confirmCancelBtn").focus();
  });
}

$("memberList").addEventListener("click", async e => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const list = await DataService.getMembers();
  const member = list.find(m => m.id === btn.dataset.id);
  if (!member) return;

  if (btn.dataset.act === "toggle") {
    member.active = !member.active;
    await DataService.saveMembers(list);
    $("adminToast").textContent = member.active ? "Đã bật thành viên" : "Đã tắt thành viên";
    await renderAdminViews();
  } else if (btn.dataset.act === "edit") {
    openMemberForm(member);
  } else if (btn.dataset.act === "del") {
    const targetName = member.realName || member.displayName || "thành viên này";
    const confirmed = await askConfirm({
      title: "Xóa khỏi cổng băng?",
      message: `Bạn có chắc muốn xóa "${targetName}" khỏi Lễ Hội Tuyết Hừng Đông không?`,
      okText: "🗑️ Xóa ngay",
      cancelText: "Giữ lại"
    });
    if (!confirmed) return;
    const filtered = list
      .filter(m => m.id !== member.id)
      .map(m => ({
        ...m,
        friends: m.friends.filter(fid => fid !== member.id),
        outgoingRequests: m.outgoingRequests.filter(fid => fid !== member.id),
        incomingRequests: m.incomingRequests.filter(fid => fid !== member.id)
      }));
    await DataService.saveMembers(filtered);
    if (editingMemberId === member.id) closeMemberForm();
    $("adminToast").textContent = `Đã xóa "${targetName}" khỏi cổng băng`;
    await renderAdminViews();
  }
});

// Xuất / nhập JSON sao lưu dữ liệu thành viên (đã băm tên & mật khẩu)
$("exportDataBtn").addEventListener("click", async () => {
  const list = await DataService.getMembers();
  const blob = new Blob([JSON.stringify(list, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `my_friend_backup_${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  $("adminToast").textContent = "Đã tải file sao lưu JSON 📦";
});

$("importDataBtn").addEventListener("click", () => $("importDataFile").click());

$("importDataFile").addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const parsed = JSON.parse(String(reader.result || "[]"));
      if (!Array.isArray(parsed)) throw new Error("INVALID");
      await DataService.saveMembers(parsed);
      $("adminToast").textContent = `Đã nhập ${parsed.length} thành viên thành công ✅`;
      await renderAdminViews();
    } catch {
      $("adminToast").textContent = "File JSON không đúng định dạng ❌";
    }
    $("importDataFile").value = "";
  };
  reader.readAsText(file);
});

// ===== Hệ thống 11+ hiệu ứng nền & bông tuyết đồng bộ theo màu ảnh =====
const effectEngine = {
  mode: "crystal",
  palette: ["#ffffff", "#bfe6ff", "#8fd4ff"],
  particles: [],
  w: 0,
  h: 0,
  tick: 0
};

function setCanvasEffect(mode = "crystal", palette = ["#ffffff", "#bfe6ff", "#8fd4ff"]) {
  effectEngine.mode = mode || "crystal";
  effectEngine.palette = palette.length ? palette : ["#ffffff", "#bfe6ff", "#8fd4ff"];
  if (effectEngine.w && effectEngine.h) {
    seedEffectParticles();
  }
}

function seedEffectParticles() {
  const { w, h, mode } = effectEngine;
  const count = mode === "bokeh" ? 36 : mode === "aurora" ? 75 : mode === "rain" ? 110 : 95;
  effectEngine.particles = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: mode === "bokeh" ? 18 + Math.random() * 44 : 2 + Math.random() * 4.5,
    v: 0.7 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.9,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.04,
    sw: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.65,
    colorIdx: i % 3
  }));
}

function drawCrystal(x, px, py, r, rot) {
  x.save();
  x.translate(px, py);
  x.rotate(rot);
  x.lineWidth = Math.max(1, r * 0.25);
  for (let k = 0; k < 3; k++) {
    x.beginPath();
    x.moveTo(-r, 0);
    x.lineTo(r, 0);
    x.stroke();
    x.rotate(Math.PI / 3);
  }
  x.restore();
}

function drawHeart(x, px, py, s, rot) {
  x.save();
  x.translate(px, py);
  x.rotate(rot);
  x.beginPath();
  x.moveTo(0, s * 0.35);
  x.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s * 1.15, 0, -s * 0.45);
  x.bezierCurveTo(s * 0.5, -s * 1.15, s, -s * 0.4, 0, s * 0.35);
  x.fill();
  x.restore();
}

function drawStar4(x, px, py, s, rot) {
  x.save();
  x.translate(px, py);
  x.rotate(rot);
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? s : s * 0.32;
    const ang = (i * Math.PI) / 4;
    if (i === 0) x.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    else x.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
  }
  x.closePath();
  x.fill();
  x.restore();
}

(function snowAndEffects() {
  const cv = $("snow");
  const x = cv.getContext("2d");

  function size() {
    effectEngine.w = cv.width = innerWidth;
    effectEngine.h = cv.height = innerHeight;
    seedEffectParticles();
  }

  size();
  addEventListener("resize", size);

  (function draw() {
    const { w, h, mode, palette, particles } = effectEngine;
    effectEngine.tick += 0.025;
    x.clearRect(0, 0, w, h);

    // Dải cực quang mềm phía trên nếu chọn chế độ aurora
    if (mode === "aurora") {
      for (let band = 0; band < 2; band++) {
        const grad = x.createLinearGradient(0, 0, w, h * 0.45);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, palette[band % palette.length]);
        grad.addColorStop(1, "transparent");
        x.save();
        x.globalAlpha = 0.22;
        x.fillStyle = grad;
        x.beginPath();
        x.moveTo(0, h * (0.14 + band * 0.1));
        for (let px = 0; px <= w; px += 40) {
          const py = h * (0.16 + band * 0.1) + Math.sin(px * 0.012 + effectEngine.tick + band * 2) * 32;
          x.lineTo(px, py);
        }
        x.lineTo(w, 0);
        x.lineTo(0, 0);
        x.closePath();
        x.fill();
        x.restore();
      }
    }

    for (const p of particles) {
      const col = palette[p.colorIdx] || "#ffffff";
      p.sw += 0.018;
      p.rot += p.vr;

      if (mode === "embers" || mode === "bokeh" || mode === "fireflies") {
        p.y -= mode === "fireflies" ? Math.sin(p.sw) * 0.6 : p.v * 0.85;
        p.x += (mode === "fireflies" ? Math.cos(p.sw * 1.3) * 0.9 : Math.sin(p.sw) * 0.7);
        if (p.y < -p.r - 10) { p.y = h + p.r + 10; p.x = Math.random() * w; }
        if (p.x < -30) p.x = w + 20;
        if (p.x > w + 30) p.x = -20;
      } else if (mode === "blizzard" || mode === "rain") {
        const spd = mode === "rain" ? p.v * 4.2 : p.v * 2.4;
        p.y += spd;
        p.x += mode === "rain" ? spd * 0.18 : spd * 0.45;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -15;
      } else {
        p.y += p.v * 0.95;
        p.x += Math.sin(p.sw) * 0.85;
        if (p.y > h + 20) { p.y = -15; p.x = Math.random() * w; }
      }

      x.save();
      x.globalAlpha = mode === "fireflies" || mode === "stars"
        ? 0.25 + 0.75 * Math.abs(Math.sin(effectEngine.tick * 1.4 + p.sw))
        : p.alpha;
      x.fillStyle = col;
      x.strokeStyle = col;

      if (mode === "crystal") {
        drawCrystal(x, p.x, p.y, p.r * 1.65, p.rot);
      } else if (mode === "blizzard") {
        x.lineWidth = Math.max(1.2, p.r * 0.45);
        x.beginPath();
        x.moveTo(p.x, p.y);
        x.lineTo(p.x - 8, p.y - 14);
        x.stroke();
      } else if (mode === "bokeh") {
        const g = x.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
        g.addColorStop(0, col);
        g.addColorStop(1, "transparent");
        x.globalAlpha = p.alpha * 0.42;
        x.fillStyle = g;
        x.beginPath();
        x.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        x.fill();
      } else if (mode === "petals") {
        x.translate(p.x, p.y);
        x.rotate(p.rot);
        x.scale(Math.cos(p.sw * 2), 1);
        x.beginPath();
        x.ellipse(0, 0, p.r * 1.4, p.r * 0.75, 0, 0, Math.PI * 2);
        x.fill();
      } else if (mode === "stars") {
        drawStar4(x, p.x, p.y, p.r * 1.8, p.rot);
      } else if (mode === "fireflies") {
        x.shadowBlur = 14;
        x.shadowColor = col;
        x.beginPath();
        x.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
        x.fill();
      } else if (mode === "hearts") {
        drawHeart(x, p.x, p.y, p.r * 2.1, Math.sin(p.sw) * 0.25);
      } else if (mode === "embers") {
        x.shadowBlur = 10;
        x.shadowColor = col;
        x.beginPath();
        x.arc(p.x, p.y, p.r * 0.75, 0, Math.PI * 2);
        x.fill();
      } else if (mode === "confetti") {
        x.translate(p.x, p.y);
        x.rotate(p.rot);
        x.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
      } else if (mode === "rain") {
        x.lineWidth = 1.4;
        x.beginPath();
        x.moveTo(p.x, p.y);
        x.lineTo(p.x - 3, p.y - 16);
        x.stroke();
      } else {
        x.beginPath();
        x.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2);
        x.fill();
      }

      x.restore();
    }

    requestAnimationFrame(draw);
  })();
})();

// ===== Pháo hoa & pháo giấy chúc mừng =====
const fxState = { confetti: [], sparks: [], running: false };
const FX_COLORS = ["#ff4d8d", "#19c2ff", "#ffd166", "#2ee6a8", "#ffffff"];

function spawnFireworkBurst(cx, cy, count = 40) {
  const baseColor = FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = 1.6 + Math.random() * 4.4;
    fxState.sparks.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.014 + Math.random() * 0.012,
      r: 2 + Math.random() * 2.4,
      c: Math.random() < 0.7 ? baseColor : "#ffffff"
    });
  }
}

function launchCelebration(mode = "full") {
  const cv = $("fx");
  cv.width = innerWidth;
  cv.height = innerHeight;

  if (mode === "full") {
    for (let i = 0; i < 120; i++) {
      fxState.confetti.push({
        x: Math.random() * cv.width,
        y: -20 - Math.random() * cv.height * 0.55,
        s: 5 + Math.random() * 8,
        v: 2.2 + Math.random() * 4,
        r: Math.random() * 6.28,
        c: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)]
      });
    }
    spawnFireworkBurst(cv.width * 0.28, cv.height * 0.26, 42);
    spawnFireworkBurst(cv.width * 0.72, cv.height * 0.22, 42);
    setTimeout(() => spawnFireworkBurst(cv.width * 0.5, cv.height * 0.18, 50), 380);
  } else {
    spawnFireworkBurst(cv.width * (0.3 + Math.random() * 0.4), cv.height * 0.3, 30);
  }

  if (fxState.running) return;
  fxState.running = true;

  const x = cv.getContext("2d");
  (function drawFx() {
    x.clearRect(0, 0, cv.width, cv.height);

    fxState.confetti = fxState.confetti.filter(q => {
      q.y += q.v;
      q.r += 0.06;
      x.save();
      x.translate(q.x, q.y);
      x.rotate(q.r);
      x.fillStyle = q.c;
      x.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2);
      x.restore();
      return q.y < cv.height + 25;
    });

    fxState.sparks = fxState.sparks.filter(s => {
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.045;
      s.vx *= 0.985;
      s.life -= s.decay;
      if (s.life <= 0) return false;
      x.save();
      x.globalAlpha = s.life;
      x.fillStyle = s.c;
      x.beginPath();
      x.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      x.fill();
      x.restore();
      return true;
    });

    if (fxState.confetti.length || fxState.sparks.length) {
      requestAnimationFrame(drawFx);
    } else {
      fxState.running = false;
      x.clearRect(0, 0, cv.width, cv.height);
    }
  })();
}

// Áp dụng chủ đề 4 mùa & biểu tượng đã chọn khi tải trang
applySiteTheme(DataService.getSiteTheme());
applySiteCrest(DataService.getSiteCrest());
