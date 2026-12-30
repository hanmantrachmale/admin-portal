using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace AdminPortal.Infrastructure;

public sealed class SelfHealthCheck : IHealthCheck
{
    public Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context, CancellationToken cancellationToken = default)
        => Task.FromResult(HealthCheckResult.Healthy("Service is running."));
}
