-- Publish migration before enabling ANALYTICS_OWNER_TELEGRAM_ID on the Worker.
-- Only user-day aggregates; actor is a domain-separated HMAC, never a Telegram ID.
CREATE TABLE IF NOT EXISTS italiano_analytics_day (
  actor TEXT NOT NULL CHECK(length(actor)=64),
  day TEXT NOT NULL CHECK(length(day)=10),
  sessions INTEGER NOT NULL DEFAULT 0 CHECK(sessions>=0),
  completed INTEGER NOT NULL DEFAULT 0 CHECK(completed BETWEEN 0 AND 250),
  last_session INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(actor,day)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS italiano_analytics_day_retention ON italiano_analytics_day(day);
