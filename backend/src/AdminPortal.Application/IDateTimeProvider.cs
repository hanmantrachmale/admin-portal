namespace AdminPortal.Application;

public interface IDateTimeProvider
{
    DateTimeOffset UtcNow { get; }
}
