using AdminPortal.Domain;
using AdminPortal.Infrastructure;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace AdminPortal.Application.Tests;

public class DependencyInjectionTests
{
    private sealed class Sample : Entity;

    [Fact]
    public void AddApplicationAndInfrastructure_ResolvesDateTimeProvider()
    {
        var services = new ServiceCollection();
        services.AddApplication();
        services.AddInfrastructure(new ConfigurationBuilder().Build());

        using var provider = services.BuildServiceProvider();
        var clock = provider.GetRequiredService<IDateTimeProvider>();

        Assert.True(Math.Abs((DateTimeOffset.UtcNow - clock.UtcNow).TotalSeconds) < 5);
    }

    [Fact]
    public void DomainException_KeepsMessage()
    {
        Assert.Equal("boom", new DomainException("boom").Message);
    }

    [Fact]
    public void Entity_GeneratesId()
    {
        Assert.NotEqual(Guid.Empty, new Sample().Id);
    }
}
