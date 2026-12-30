# Database

SQL Server 2019+ database `AdminPortal`, managed with plain versioned T-SQL scripts.

```
database/
  scripts/     000_create_database.sql (idempotent)
  migrations/  V####__Description.sql (forward-only, idempotent)
  deploy/      Deploy-Database.ps1
  backup/      backup-restore.sql (examples)
```

## Deploy (local / dev / test)
Requires `sqlcmd`. Credentials come from `DB_USER` / `DB_PASSWORD` environment variables, otherwise integrated security is used. Never commit credentials.

```powershell
./database/deploy/Deploy-Database.ps1 -Server localhost -Database AdminPortal -Environment Local
./database/deploy/Deploy-Database.ps1 -Server localhost -WhatIf   # dry run
```

Run it twice to verify idempotency: the second run must skip every migration. Production requires `-ConfirmProduction`.

## Authoring rules
- Next file is `V<next 4-digit number>__PascalCaseDescription.sql`; numbers are contiguous.
- Never edit an applied migration (its checksum is verified); add a new one.
- Scripts must be re-runnable (`IF OBJECT_ID ... IS NULL`).
- Follow the standards in [docs/database](../docs/database/naming-conventions.md).
