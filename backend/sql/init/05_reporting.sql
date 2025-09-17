CREATE SCHEMA IF NOT EXISTS reporting;

CREATE TABLE reporting.daily_visits (
    date DATE NOT NULL,
    site_id INT NOT NULL,
    visits_count INT DEFAULT 0,
    unique_members INT DEFAULT 0,
    PRIMARY KEY(date, site_id)
);
