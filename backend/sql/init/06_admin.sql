CREATE SCHEMA IF NOT EXISTS admin;

CREATE TABLE admin.settings (
    setting_id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE,
    value VARCHAR(255),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE admin.audit_trail (
    audit_id BIGSERIAL PRIMARY KEY,
    action VARCHAR(200) NOT NULL,
    user_id UUID NOT NULL REFERENCES auth.users(user_id) ON DELETE RESTRICT,
    timestamp TIMESTAMP DEFAULT NOW(),
    details TEXT
);
