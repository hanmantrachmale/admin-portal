# Backup and restore strategy

Targets (assumptions, to be confirmed with operations): RPO 15 minutes, RTO 4 hours. Recovery model FULL.

| Type | Frequency | Retention |
|---|---|---|
| Full | weekly | 5 weeks |
| Differential | daily | 2 weeks |
| Transaction log | every 15 minutes | 2 weeks |

- Use `WITH CHECKSUM, COMPRESSION`; run `RESTORE VERIFYONLY` after each full backup.
- Store backups encrypted (backup encryption or TDE) on storage separate from the data volume, with an off-site copy.
- Restore order: latest full (NORECOVERY), latest differential (NORECOVERY), log backups up to the target time (`STOPAT`), then RECOVERY. Examples: `database/backup/backup-restore.sql`.
- Perform a restore drill to a non-production server at least quarterly and record the result.
- Production backup automation (SQL Agent or managed service) is out of scope here; this document is the standard it must meet.
