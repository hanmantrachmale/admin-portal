using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace AdminPortal.Api.Tests;

[ApiController]
[Asp.Versioning.ApiVersionNeutral]
[Route("test-throw")]
public sealed class ThrowingController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => throw new InvalidOperationException("kaboom");
}

public class ApiIntegrationTests
{
    private static WebApplicationFactory<Program> Create(string environment) =>
        new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
        {
            builder.UseEnvironment(environment);
            builder.ConfigureServices(services =>
                services.AddControllers().AddApplicationPart(typeof(ThrowingController).Assembly));
        });

    [Theory]
    [InlineData("/health/live")]
    [InlineData("/health/ready")]
    public async Task HealthEndpoints_ReturnOk(string url)
    {
        using var factory = Create("Development");
        var response = await factory.CreateClient().GetAsync(url);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task Ping_ReturnsOkAndReportsVersions()
    {
        using var factory = Create("Development");
        var response = await factory.CreateClient().GetAsync("/api/v1/ping");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.True(response.Headers.Contains("api-supported-versions"));
    }

    [Fact]
    public async Task UnknownVersion_IsRejected()
    {
        using var factory = Create("Development");
        var response = await factory.CreateClient().GetAsync("/api/v9/ping");
        Assert.True(response.StatusCode is HttpStatusCode.BadRequest or HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task Swagger_ServedInDevelopment()
    {
        using var factory = Create("Development");
        var response = await factory.CreateClient().GetAsync("/swagger/v1/swagger.json");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task Swagger_NotServedInProduction()
    {
        using var factory = Create("Production");
        var response = await factory.CreateClient().GetAsync("/swagger/v1/swagger.json");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task ThrowingEndpoint_ReturnsProblemDetails500()
    {
        using var factory = Create("Production");
        var response = await factory.CreateClient().GetAsync("/test-throw");
        Assert.Equal(HttpStatusCode.InternalServerError, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
        Assert.DoesNotContain("kaboom", await response.Content.ReadAsStringAsync());
    }
}
