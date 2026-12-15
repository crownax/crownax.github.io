-- Private data only: never commit seed rows or Telegram identities.
CREATE TABLE IF NOT EXISTS avatar_presets (
  id TEXT PRIMARY KEY, character TEXT NOT NULL, outfit TEXT NOT NULL,
  image TEXT NOT NULL, sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS avatar_preset_access (
  user_id TEXT NOT NULL, preset_id TEXT NOT NULL REFERENCES avatar_presets(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id,preset_id)
);
-- Optionally provision one hashed, short-lived activation code per intended person.
-- Keep code seed data outside version control.
CREATE TABLE IF NOT EXISTS avatar_preset_codes (
  code_hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL,
  redeemed_by TEXT, claim_nonce TEXT
);
CREATE TABLE IF NOT EXISTS avatar_preset_code_items (
  code_hash TEXT NOT NULL REFERENCES avatar_preset_codes(code_hash) ON DELETE CASCADE,
  preset_id TEXT NOT NULL REFERENCES avatar_presets(id) ON DELETE CASCADE,
  PRIMARY KEY (code_hash,preset_id)
);
-- Opt in only after confirming audience. Missing row/table is private-grant-only.
CREATE TABLE IF NOT EXISTS avatar_preset_settings (
  name TEXT PRIMARY KEY, enabled INTEGER NOT NULL CHECK(enabled IN (0,1))
);
