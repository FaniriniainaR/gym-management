using Gym.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace Gym.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;

    public AuthController(AuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest req)
    {
        var user = await _authService.RegisterAsync(req.username, req.Password, req.role);
        return Ok(new { user.user_id, user.username, user.role });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        var token = await _authService.LoginAsync(req.username, req.Password);
        return Ok(new { token });
    }

    public record RegisterRequest(string username, string Password, string role);
    public record LoginRequest(string username, string Password);
}
