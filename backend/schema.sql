-- QD_KSM schema
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  name_hash TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  greeting TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT '#4da3ff',
  avatar TEXT NOT NULL DEFAULT '',
  pass_hash TEXT,
  is_admin INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  gifts_received INTEGER NOT NULL DEFAULT 0,
  hearts_received INTEGER NOT NULL DEFAULT 0,
  game_score INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS friendships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_a TEXT NOT NULL,
  member_b TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(member_a, member_b)
);

CREATE TABLE IF NOT EXISTS gifts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_member TEXT NOT NULL,
  to_member TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'gift',
  message TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS join_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name_hash TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);
