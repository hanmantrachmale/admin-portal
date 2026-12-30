# Audit columns

All times are UTC `datetime2(3)`. Mirrored by `AuditableEntity` in the Domain project.

| Column | Type | Notes |
|---|---|---|
| CreatedAtUtc | datetime2(3) NOT NULL | `DF_<Table>_CreatedAtUtc DEFAULT SYSUTCDATETIME()` |
| CreatedBy | nvarchar(128) NOT NULL | user id/name |
| UpdatedAtUtc | datetime2(3) NULL | set on every update |
| UpdatedBy | nvarchar(128) NULL | |
| IsDeleted | bit NOT NULL | `DF_<Table>_IsDeleted DEFAULT 0` |
| DeletedAtUtc | datetime2(3) NULL | |
| DeletedBy | nvarchar(128) NULL | |
| RowVersion | rowversion NOT NULL | optimistic concurrency |

Rows are soft deleted by default; hard deletes need review.
