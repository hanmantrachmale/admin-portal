using AdminPortal.Domain;

namespace AdminPortal.Application.Tests.Domain;

public class AuditableEntityTests
{
    private sealed class Sample : AuditableEntity { }

    private static readonly DateTime Now = new(2026, 1, 1, 10, 0, 0, DateTimeKind.Utc);

    [Fact]
    public void NewInstance_IsNotDeleted()
    {
        var e = new Sample();
        Assert.False(e.IsDeleted);
        Assert.Null(e.UpdatedAtUtc);
    }

    [Fact]
    public void MarkCreated_SetsFields()
    {
        var e = new Sample();
        e.MarkCreated("alice", Now);
        Assert.Equal("alice", e.CreatedBy);
        Assert.Equal(Now, e.CreatedAtUtc);
    }

    [Fact]
    public void MarkUpdated_SetsFields()
    {
        var e = new Sample();
        e.MarkUpdated("bob", Now);
        Assert.Equal("bob", e.UpdatedBy);
        Assert.Equal(Now, e.UpdatedAtUtc);
    }

    [Fact]
    public void MarkDeleted_SetsFields()
    {
        var e = new Sample();
        e.MarkDeleted("carol", Now);
        Assert.True(e.IsDeleted);
        Assert.Equal("carol", e.DeletedBy);
        Assert.Equal(Now, e.DeletedAtUtc);
    }
}
