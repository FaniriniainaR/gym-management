using Gym.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace Gym.Api.Controllers;

[ApiController]
[Route("api/checkin")]
public class CheckinController : ControllerBase
{
    private readonly CheckinService _checkinService;

    public CheckinController(CheckinService checkinService)
    {
        _checkinService = checkinService;
    }

    [HttpPost]
    public async Task<IActionResult> Checkin([FromBody] CheckinRequest request)
    {
        var result = await _checkinService.ProcessCheckinAsync(request.qr_hash);
        return Ok(new { message = result });
    }

    public record CheckinRequest(string qr_hash);
}
