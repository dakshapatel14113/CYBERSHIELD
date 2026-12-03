/*
# Create CyberShield AI tables (single-tenant, no sign-in)

1. Plain-English summary
CyberShield AI is an educational web app with no user accounts. Visitors use tools
anonymously. This migration creates the first database tables so app state can be
persisted server-side instead of only in the browser:

- `user_progress`: stores each visitor's learning progress (completed Cyber Academy
  lessons, quiz scores) and Privacy Shield checklist answers. Rows are keyed by an
  anonymous `device_key` (a random id generated in the visitor's browser), NOT by any
  personal identifier. The app never collects names, emails, or message content.
- `feedback`: stores optional feedback messages visitors send from the Contact page.

2. New Tables
- `user_progress`
  - `id` (uuid, primary key, auto-generated)
  - `device_key` (text, unique, not null) — anonymous random key from the browser
  - `completed_lessons` (jsonb, not null, default '[]') — array of lesson ids
  - `privacy_checklist` (jsonb, not null, default '[]') — array of checked item ids
  - `quiz_scores` (jsonb, not null, default '{}') — object mapping lesson id -> best score
  - `created_at` (timestamptz, default now)
  - `updated_at` (timestamptz, default now)
- `feedback`
  - `id` (uuid, primary key, auto-generated)
  - `device_key` (text, not null) — same anonymous key, so feedback is not tied to identity
  - `category` (text, not null, default 'general') — one of: general, bug, idea, safety
  - `message` (text, not null) — feedback body, 4..2000 chars enforced by CHECK
  - `created_at` (timestamptz, default now)

3. Security
- Row Level Security is ENABLED on both tables.
- The app has no sign-in screen, so policies target `anon` + `authenticated` and are
  intentionally open (`USING/WITH CHECK (true)`): data is anonymous by design and no row
  contains personal information. This is documented as intentional.
- `feedback` is write-only for visitors: INSERT allowed; SELECT/UPDATE/DELETE are NOT
  granted or policed, so visitors cannot read or tamper with anyone's feedback.
- CHECK constraints reject bad device keys, empty/oversized messages, bad categories and
  wrong JSON shapes.
- Grants: `user_progress` full CRUD to anon+authenticated; `feedback` INSERT only.

4. Important notes
- No user_id / auth.uid(): the app is single-tenant with anonymous use.
- The `updated_at` trigger uses the `set_updated_at()` function created in the previous
  migration to keep the sync timestamp accurate.
*/

CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_key text UNIQUE NOT NULL,
  completed_lessons jsonb NOT NULL DEFAULT '[]'::jsonb,
  privacy_checklist jsonb NOT NULL DEFAULT '[]'::jsonb,
  quiz_scores jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT device_key_not_empty CHECK (length(device_key) BETWEEN 8 AND 128),
  CONSTRAINT completed_lessons_is_array CHECK (jsonb_typeof(completed_lessons) = 'array'),
  CONSTRAINT privacy_checklist_is_array CHECK (jsonb_typeof(privacy_checklist) = 'array'),
  CONSTRAINT quiz_scores_is_object CHECK (jsonb_typeof(quiz_scores) = 'object')
);

CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_key text NOT NULL,
  category text NOT NULL DEFAULT 'general',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT device_key_not_empty CHECK (length(device_key) BETWEEN 8 AND 128),
  CONSTRAINT message_not_empty CHECK (char_length(message) BETWEEN 4 AND 2000),
  CONSTRAINT category_allowed CHECK (category IN ('general', 'bug', 'idea', 'safety'))
);

DROP TRIGGER IF EXISTS trg_user_progress_updated_at ON user_progress;
CREATE TRIGGER trg_user_progress_updated_at
BEFORE UPDATE ON user_progress
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- user_progress: intentionally open policies (anonymous, no personal data, keyed by random device key)
DROP POLICY IF EXISTS "anon_select_user_progress" ON user_progress;
CREATE POLICY "anon_select_user_progress" ON user_progress FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_user_progress" ON user_progress;
CREATE POLICY "anon_insert_user_progress" ON user_progress FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_user_progress" ON user_progress;
CREATE POLICY "anon_update_user_progress" ON user_progress FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_user_progress" ON user_progress;
CREATE POLICY "anon_delete_user_progress" ON user_progress FOR DELETE
TO anon, authenticated USING (true);

-- feedback: visitors may send feedback but never read or modify anyone's feedback
DROP POLICY IF EXISTS "anon_insert_feedback" ON feedback;
CREATE POLICY "anon_insert_feedback" ON feedback FOR INSERT
TO anon, authenticated WITH CHECK (true);

GRANT SELECT, INSERT, UPDATE, DELETE ON user_progress TO anon, authenticated;
GRANT INSERT ON feedback TO anon, authenticated;
