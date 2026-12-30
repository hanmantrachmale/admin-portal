-- Example backup/restore scripts. sqlcmd variables: DatabaseName, BackupDir (and StopAt for restore)
-- Full (weekly)
BACKUP DATABASE [$(DatabaseName)] TO DISK = N'$(BackupDir)\$(DatabaseName)_full.bak'
    WITH CHECKSUM, COMPRESSION, INIT, STATS = 10;
RESTORE VERIFYONLY FROM DISK = N'$(BackupDir)\$(DatabaseName)_full.bak' WITH CHECKSUM;
GO
-- Differential (daily)
BACKUP DATABASE [$(DatabaseName)] TO DISK = N'$(BackupDir)\$(DatabaseName)_diff.bak'
    WITH DIFFERENTIAL, CHECKSUM, COMPRESSION, INIT, STATS = 10;
GO
-- Transaction log (every 15 minutes)
BACKUP LOG [$(DatabaseName)] TO DISK = N'$(BackupDir)\$(DatabaseName)_log.trn'
    WITH CHECKSUM, COMPRESSION, NOINIT, STATS = 10;
GO
-- Point-in-time restore (run manually, e.g. StopAt = 2026-01-01T10:15:00)
-- RESTORE DATABASE [$(DatabaseName)] FROM DISK = N'$(BackupDir)\$(DatabaseName)_full.bak' WITH NORECOVERY, REPLACE;
-- RESTORE DATABASE [$(DatabaseName)] FROM DISK = N'$(BackupDir)\$(DatabaseName)_diff.bak' WITH NORECOVERY;
-- RESTORE LOG [$(DatabaseName)] FROM DISK = N'$(BackupDir)\$(DatabaseName)_log.trn' WITH STOPAT = N'$(StopAt)', RECOVERY;
