-- Creates the application database if it does not exist. Idempotent.
-- sqlcmd variable: DatabaseName (e.g. sqlcmd -v DatabaseName=AdminPortal)
SET NOCOUNT ON;
IF DB_ID(N'$(DatabaseName)') IS NULL
BEGIN
    CREATE DATABASE [$(DatabaseName)] COLLATE SQL_Latin1_General_CP1_CI_AS;
    PRINT 'Database created.';
END
GO
ALTER DATABASE [$(DatabaseName)] SET RECOVERY FULL;
ALTER DATABASE [$(DatabaseName)] SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;
GO
