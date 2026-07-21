CREATE TABLE IF NOT EXISTS users(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ALTER TABLE users
-- ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255);

-- DO $$
-- BEGIN
--     IF EXISTS (
--         SELECT 1
--         FROM information_schema.columns
--         WHERE table_name = 'users' AND column_name = 'password'
--     ) AND NOT EXISTS (
--         SELECT 1
--         FROM information_schema.columns
--         WHERE table_name = 'users' AND column_name = 'password_hash'
--     ) THEN
--         ALTER TABLE users RENAME COLUMN password TO password_hash;
--     END IF;
-- END $$;

-- UPDATE users
-- SET password_hash = COALESCE(password_hash, password)
-- WHERE password_hash IS NULL AND password IS NOT NULL;