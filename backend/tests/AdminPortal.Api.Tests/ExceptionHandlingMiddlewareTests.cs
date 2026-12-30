using System.Text.Json;
using AdminPortal.Api.Middleware;
using AdminPortal.Application;
using AdminPortal.Domain;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging.Abstractions;

namespace AdminPortal.Api.Tests;

public class ExceptionHandlingMiddlewareTests
{
    private sealed class FakeEnvironment(string name) : IHostEnvironment
    {
        public string EnvironmentName { get; set; } = name;
        public string ApplicationName { get; set; } = "Test";
        public string ContentRootPath { get; set; } = "";
        public IFileProvider ContentRootFileProvider { get; set; } = new NullFileProvider();
    }

    private static async Task<(int Status, JsonElement Body)> RunAsync(Exception ex, string env)
    {
        var middleware = new ExceptionHandlingMiddleware(
            _ => throw ex, NullLogger<ExceptionHandlingMiddleware>.Instance, new FakeEnvironment(env));
        var context = new DefaultHttpContext();
        context.Response.Body = new MemoryStream();

        await middleware.InvokeAsync(context);

        context.Response.Body.Position = 0;
        var body = await JsonDocument.ParseAsync(context.Response.Body);
        return (context.Response.StatusCode, body.RootElement.Clone());
    }

    [Theory]
    [InlineData(typeof(NotFoundException), 404)]
    [InlineData(typeof(ValidationException), 400)]
    [InlineData(typeof(DomainException), 422)]
    [InlineData(typeof(InvalidOperationException), 500)]
    public async Task MapsExceptionToStatus(Type type, int expected)
    {
        var ex = (Exception)Activator.CreateInstance(type, "msg")!;
        var (status, body) = await RunAsync(ex, Environments.Production);

        Assert.Equal(expected, status);
        Assert.Equal(expected, body.GetProperty("status").GetInt32());
        Assert.True(body.TryGetProperty("traceId", out _));
    }

    [Fact]
    public async Task HidesDetailOfServerErrorsOutsideDevelopment()
    {
        var (_, body) = await RunAsync(new InvalidOperationException("secret"), Environments.Production);
        Assert.False(body.TryGetProperty("detail", out var d) && d.ValueKind != JsonValueKind.Null);
    }

    [Fact]
    public async Task IncludesDetailInDevelopment()
    {
        var (_, body) = await RunAsync(new InvalidOperationException("secret"), Environments.Development);
        Assert.Equal("secret", body.GetProperty("detail").GetString());
    }
}
