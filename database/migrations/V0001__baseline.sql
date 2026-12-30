-- Baseline: schema version journal. Idempotent.
IF OBJECT_ID(N'dbo.SchemaVersion', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.SchemaVersion
    (
        Version      INT            NOT NULL,
        Description  NVARCHAR(200)  NOT NULL,
        ScriptName   NVARCHAR(260)  NOT NULL,
        Checksum     CHAR(64)       NOT NULL,
        AppliedAtUtc DATETIME2(3)   NOT NULL CONSTRAINT DF_SchemaVersion_AppliedAtUtc DEFAULT (SYSUTCDATETIME()),
        AppliedBy    NVARCHAR(128)  NOT NULL CONSTRAINT DF_SchemaVersion_AppliedBy DEFAULT (SUSER_SNAME()),
        CONSTRAINT PK_SchemaVersion PRIMARY KEY CLUSTERED (Version),
        CONSTRAINT UQ_SchemaVersion_ScriptName UNIQUE (ScriptName)
    );
END
GO
