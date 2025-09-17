CREATE SCHEMA IF NOT EXISTS members;

CREATE TABLE members.members (
    member_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(50),
    qr_hash VARCHAR(255) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_members_qr_hash ON members.members(qr_hash);

CREATE TABLE members.member_profiles (
    profile_id BIGSERIAL PRIMARY KEY,
    member_id UUID NOT NULL REFERENCES members.members(member_id) ON DELETE CASCADE,
    prefs JSONB,
    medical_info_enc TEXT
);
