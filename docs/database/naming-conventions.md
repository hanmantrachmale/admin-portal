# Database naming conventions

- Database: `AdminPortal`. Default schema `dbo`; per-module schemas allowed later (PascalCase).
- Tables: PascalCase, singular (`User`, `AuditLog`). Junction tables: `UserRole`.
- Columns: PascalCase. Primary key column is `Id`; foreign key column is `<Parent>Id`. Booleans start with `Is`/`Has`. Timestamps end with `Utc`.
- Constraints and indexes:

| Object | Pattern | Example |
|---|---|---|
| Primary key | `PK_<Table>` | `PK_User` |
| Foreign key | `FK_<Child>_<Parent>` (add column if ambiguous) | `FK_UserRole_User` |
| Index | `IX_<Table>_<Columns>` | `IX_UserRole_UserId` |
| Unique | `UQ_<Table>_<Columns>` | `UQ_User_Email` |
| Default | `DF_<Table>_<Column>` | `DF_User_CreatedAtUtc` |
| Check | `CK_<Table>_<Rule>` | `CK_User_EmailNotEmpty` |

- Stored procedures `usp_<Verb><Noun>`; views `vw_<Name>`. No reserved words, abbreviations or spaces.
- Migration files: `V####__PascalCaseDescription.sql`.
