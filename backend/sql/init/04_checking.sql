CREATE SCHEMA IF NOT EXISTS checkin;

CREATE TABLE checkin.checkin_logs (
    log_id BIGSERIAL PRIMARY KEY,
    member_id UUID NOT NULL REFERENCES members.members(member_id) ON DELETE CASCADE,
    qr_hash VARCHAR(255) NOT NULL,
    scanned_at TIMESTAMP DEFAULT NOW(),
    source VARCHAR(50),
    result VARCHAR(50),
    synced BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_checkin_scanned_at ON checkin.checkin_logs(scanned_at);
CREATE INDEX idx_checkin_member_scanned ON checkin.checkin_logs(member_id, scanned_at);

CREATE TABLE checkin.device_sync_status (
    device_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    last_sync_at TIMESTAMP,
    cache_version VARCHAR(50)
);

-- Table temporaire simulant Redis (optionnel pour SQL Server)
CREATE TABLE IF NOT EXISTS checkin.cache_qr (
    qr_hash VARCHAR(255) PRIMARY KEY,
    member_id UUID NOT NULL,
    status VARCHAR(50),
    cached_at TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_cache_qr_expiry ON checkin.cache_qr(cached_at);
