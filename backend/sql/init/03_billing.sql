CREATE SCHEMA IF NOT EXISTS billing;

CREATE TABLE billing.plans (
    plan_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    duration_months INT NOT NULL
);

CREATE TABLE billing.subscriptions (
    subscription_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES members.members(member_id) ON DELETE CASCADE,
    plan_id INT NOT NULL REFERENCES billing.plans(plan_id),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(50)
);

CREATE INDEX idx_subscriptions_member ON billing.subscriptions(member_id);

CREATE TABLE billing.payments (
    payment_id BIGSERIAL PRIMARY KEY,
    subscription_id UUID NOT NULL REFERENCES billing.subscriptions(subscription_id) ON DELETE CASCADE,
    amount NUMERIC(10,2) NOT NULL,
    method VARCHAR(50),
    status VARCHAR(50),
    timestamp TIMESTAMP DEFAULT NOW()
);
