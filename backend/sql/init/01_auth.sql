CREATE SCHEMA IF NOT EXISTS auth;

CREATE TABLE auth.users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) CHECK (role IN ('admin','staff','member')),
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE auth.user_audit (
    audit_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(user_id),
    action VARCHAR(200) NOT NULL,
    timestamp TIMESTAMP DEFAULT NOW(),
    ip VARCHAR(50)
);
