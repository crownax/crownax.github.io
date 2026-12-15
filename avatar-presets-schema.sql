-- Private data only: never commit seed rows or Telegram identities.
CREATE TABLE IF NOT EXISTS avatar_presets (
  id TEXT PRIMARY KEY, character TEXT NOT NULL, outfit TEXT NOT NULL,
  image TEXT NOT NULL, sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS avatar_preset_access (
  user_id TEXT NOT NULL, preset_id TEXT NOT NULL REFERENCES avatar_presets(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id,preset_id)
);
