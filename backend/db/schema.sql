-- ChronosGrid Financial Operations — database schema
-- Database: chronosgrid

-- ---------------------------------------------------------------------------
-- transactions
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS transactions (
    id                VARCHAR(32) PRIMARY KEY,
    amount            NUMERIC(18, 2) NOT NULL,
    currency          VARCHAR(8)  NOT NULL DEFAULT 'USD',
    status            VARCHAR(16) NOT NULL CHECK (status IN ('Settled', 'Pending', 'Failed')),
    source_bank       VARCHAR(128) NOT NULL,
    destination_bank  VARCHAR(128) NOT NULL,
    region            VARCHAR(64)  NOT NULL,
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_status     ON transactions (status);

-- ---------------------------------------------------------------------------
-- system_status
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS system_status (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(128) UNIQUE NOT NULL,
    status      VARCHAR(16) NOT NULL CHECK (status IN ('UP', 'DOWN', 'Degraded')),
    latency_ms  INTEGER NOT NULL DEFAULT 0,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- alerts
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS alerts (
    id               VARCHAR(32) PRIMARY KEY,
    severity         VARCHAR(8) NOT NULL CHECK (severity IN ('HIGH', 'MEDIUM', 'LOW')),
    message          TEXT NOT NULL,
    affected_system  VARCHAR(128) NOT NULL,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_alerts_severity ON alerts (severity);

-- ---------------------------------------------------------------------------
-- liquidity
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS liquidity (
    id          SERIAL PRIMARY KEY,
    market      VARCHAR(64) UNIQUE NOT NULL,
    percent     NUMERIC(5, 2) NOT NULL CHECK (percent >= 0 AND percent <= 100),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
