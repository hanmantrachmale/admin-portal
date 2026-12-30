using AdminPortal.Application;
using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;

namespace AdminPortal.Api.Controllers.V1;

[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/[controller]")]
public sealed class PingController(IDateTimeProvider clock) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public IActionResult Get() => Ok(new { status = "ok", timestampUtc = clock.UtcNow });
}
