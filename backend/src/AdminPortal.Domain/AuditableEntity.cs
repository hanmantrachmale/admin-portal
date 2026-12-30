namespace AdminPortal.Domain;

/// <summary>Entity with the standard audit columns (see docs/database/audit-columns.md). All timestamps are UTC.</summary>
public abstract class AuditableEntity : Entity
{
    public DateTime CreatedAtUtc { get; private set; }
    public string CreatedBy { get; private set; } = string.Empty;
    public DateTime? UpdatedAtUtc { get; private set; }
    public string? UpdatedBy { get; private set; }
    public bool IsDeleted { get; private set; }
    public DateTime? DeletedAtUtc { get; private set; }
    public string? DeletedBy { get; private set; }

    public void MarkCreated(string user, DateTime utcNow)
    {
        CreatedBy = user;
        CreatedAtUtc = utcNow;
    }

    public void MarkUpdated(string user, DateTime utcNow)
    {
        UpdatedBy = user;
        UpdatedAtUtc = utcNow;
    }

    public void MarkDeleted(string user, DateTime utcNow)
    {
        IsDeleted = true;
        DeletedBy = user;
        DeletedAtUtc = utcNow;
    }
}
