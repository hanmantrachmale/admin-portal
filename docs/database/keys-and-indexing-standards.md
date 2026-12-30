# Keys and indexing standards

## Primary keys
- Every table has a single-column surrogate primary key named `Id`, constraint `PK_<Table>`.
- Default type: `uniqueidentifier` with `DF_<Table>_Id DEFAULT NEWSEQUENTIALID()` (matches `Entity.Id` as Guid).
- `bigint IDENTITY` is allowed for high-volume tables (decide in review).
- Junction tables may use a composite key of the two foreign keys.

## Foreign keys
- Always declared explicitly, named `FK_<Child>_<Parent>`, with matching column type.
- Default `ON DELETE NO ACTION`; cascade only with documented justification. Soft delete is preferred.
- Every foreign key column has a supporting index `IX_<Table>_<Column>`.

## Indexing
- Clustered index = primary key unless a documented reason exists.
- Index FK columns and columns used in frequent filters, joins and sorting.
- Business uniqueness via a `UQ_` constraint or unique index; with soft delete use a filtered unique index (`WHERE IsDeleted = 0`).
- Use `INCLUDE` for covering columns rather than wide keys; keep keys narrow.
- Avoid duplicate or overlapping indexes; check the query plan for new indexes. Review unused indexes periodically (`sys.dm_db_index_usage_stats`).

## Template example (not deployed)
```sql
CREATE TABLE dbo.Child (
    Id uniqueidentifier NOT NULL CONSTRAINT DF_Child_Id DEFAULT NEWSEQUENTIALID(),
    ParentId uniqueidentifier NOT NULL,
    Code nvarchar(50) NOT NULL,
    IsDeleted bit NOT NULL CONSTRAINT DF_Child_IsDeleted DEFAULT 0,
    -- other audit columns: see audit-columns.md
    CONSTRAINT PK_Child PRIMARY KEY CLUSTERED (Id),
    CONSTRAINT FK_Child_Parent FOREIGN KEY (ParentId) REFERENCES dbo.Parent (Id),
    CONSTRAINT CK_Child_CodeNotEmpty CHECK (LEN(Code) > 0)
);
CREATE INDEX IX_Child_ParentId ON dbo.Child (ParentId);
CREATE UNIQUE INDEX UQ_Child_Code ON dbo.Child (Code) WHERE IsDeleted = 0;
```
