using AdminPortal.Infrastructure;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;

namespace AdminPortal.Api.Extensions;

public static class HealthCheckExtensions
{
    public static WebApplication MapHealthCheckEndpoints(this WebApplication app)
    {
        // Liveness: process is up; runs no checks.
        app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
        // Readiness: runs checks tagged "ready".
        app.MapHealthChecks("/health/ready", new HealthCheckOptions
        {
            Predicate = check => check.Tags.Contains(DependencyInjection.ReadyTag),
        });
        return app;
    }
}
