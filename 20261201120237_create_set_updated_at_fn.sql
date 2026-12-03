/*
# Create set_updated_at helper function

1. Plain-English summary
Adds a small reusable database function that stamps the `updated_at` column with the
current time whenever a row is updated. Used by the `user_progress` table trigger.

2. New objects
- Function `set_updated_at` (returns trigger): sets NEW.updated_at = now().

3. Security
- This is an internal trigger function, not a public RPC.
- EXECUTE is revoked from PUBLIC/anon and granted to the table owner roles only.
*/

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION set_updated_at() FROM PUBLIC, anon;
