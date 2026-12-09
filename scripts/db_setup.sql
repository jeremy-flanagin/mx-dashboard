CREATE TABLE IF NOT EXISTS Player (
    PlayerId uuid PRIMARY KEY NOT NULL,
    name varchar(16) NOT NULL,
    CONSTRAINT valid_username CHECK (length(name) >= 3 and length(name) <= 16 and regexp_like(name, '^[a-z0-9_][^\s]*$'))
);

CREATE TABLE IF NOT EXISTS CheckType (
    CheckType varchar PRIMARY KEY,
    Name varchar NOT NULL
);

-- CREATE TABLE IF NOT EXISTS CheckMetric (
--     CheckType varchar NOT NULL,
--     Metric varchar NOT NULL,
--     PRIMARY KEY(CheckType, Metric),
--     FOREIGN KEY(CheckType) REFERENCES CheckType(CheckType)
-- ) ;

CREATE TABLE IF NOT EXISTS CheckValue (
    PlayerId uuid NOT NULL,
    DateTime TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (CURRENT_TIMESTAMP),
    CheckType varchar NOT NULL,
    Metric varchar NOT NULL,
    value float NOT NULL,
    PRIMARY KEY(PlayerId, DateTime, CheckType, Metric),
    FOREIGN KEY(PlayerId) REFERENCES Player(PlayerId)
);


INSERT INTO CheckType(CheckType, Name) VALUES
('pl', 'Plugin'),
('v', 'Velocity'),
('s', 'Sprint'),
('m', 'Movement'),
('ac', 'Auto Clicker'),
('Aml', 'Aim ML'),
('Aiqr', 'Aim IQR'),
('Aiqre', 'Aim IQR Entropy'),
('Aiqrp', 'Aim IQR Pattern'),
('Aiqrf', 'Aim IQR Factor'),
('Aiqri', 'Aim IQR Improbable'),
('Aan', 'Aim Analysis'),
('Aanr', 'Aim Analysis Rank'),
('Abf', 'Aim Basic Flaw'),
('Abs', 'Aim Basic Streak'),
('Abi', 'Aim Basic Interpolation'),
('Acep', 'Aim Complex Entropy'),
('Aces', 'Aim Complex Entropy'),
('Acd', 'Aim Complex Distinct'),
('Acs', 'Aim Complex Spikes'),
('Acr', 'Aim Complex Randomizer'),
('Ac1', 'Aim Constant Type'),
('Ac2', 'Aim Constant Type'),
('Ac3', 'Aim Constant Type'),
('Af', 'Aim Factor'),
('Aip', 'Aim Invalid Pitch'),
('Ail', 'Aim Inconsistent Too'),
('Aiz', 'Aim Inconsistent Zero'),
('Ap', 'Aim Pattern'),
('As', 'Aim Smooth')
;

DROP TABLE session;
CREATE TABLE Session (
    UserId uuid PRIMARY KEY,
    SessionId varchar(32) NOT NULL,
    ExpirationDate TIMESTAMP WITH TIME ZONE NOT NULL
);