CREATE TABLE IF NOT EXISTS Player (
    PlayerId uuid PRIMARY KEY,
    name varchar(16) NOT NULL,
    CONSTRAINT valid_username CHECK (length(name) >= 3 and length(name) <= 16 and regexp_like(name, '^[a-z0-9_][^\s]*$'))
);

CREATE TABLE IF NOT EXISTS CheckType (
    CheckType varchar PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS CheckMetric(
    CheckType varchar,
    Metric varchar,
    PRIMARY KEY(CheckType, Metric),
    FOREIGN KEY(CheckType) REFERENCES CheckType(CheckType)
) ;

CREATE TABLE IF NOT EXISTS CheckValue (
    PlayerId uuid,
    DateTime date,
    CheckType varchar,
    Metric varchar,
    value float NOT NULL,
    PRIMARY KEY(PlayerId, DateTime, CheckType, Metric),
    FOREIGN KEY(PlayerId) REFERENCES Player(PlayerId),
    FOREIGN KEY(CheckType, Metric) REFERENCES CheckMetric(CheckType, Metric)
);