using System.Diagnostics;
using AdminPortal.Application;
using AdminPortal.Domain;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Api.Middleware;

public sealed class ExceptionHandlingMiddleware(
    RequestDelegate next,
    ILogger<ExceptionHandlingMiddleware> logger,
    IHostEnvironment environment)
{
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex) when (!context.Response.HasStarted)
        {
            var (status, title) = Map(ex);
            if (status >= StatusCodes.Status500InternalServerError)
            {
                logger.LogError(ex, "Unhandled exception for {Method} {Path}", context.Request.Method, context.Request.Path);
            }
            else
            {
                logger.LogWarning(ex, "Request failed with {StatusCode} for {Method} {Path}", status, context.Request.Method, context.Request.Path);
            }

            var problem = new ProblemDetails
            {
                Status = status,
                Title = title,
                Type = $"https://httpstatuses.io/{status}",
                Instance = context.Request.Path,
                Detail = environment.IsDevelopment() || status < StatusCodes.Status500InternalServerError
                    ? ex.Message
                    : null,
            };
            problem.Extensions["traceId"] = Activity.Current?.Id ?? context.TraceIdentifier;

            context.Response.Clear();
            context.Response.StatusCode = status;
            await context.Response.WriteAsJsonAsync(problem, options: null, contentType: "application/problem+json");
        }
    }

    private static (int Status, string Title) Map(Exception ex) => ex switch
    {
        NotFoundException => (StatusCodes.Status404NotFound, "Resource not found"),
        ValidationException => (StatusCodes.Status400BadRequest, "Validation failed"),
        DomainException => (StatusCodes.Status422UnprocessableEntity, "Business rule violated"),
        _ => (StatusCodes.Status500InternalServerError, "An unexpected error occurred"),
    };
}
