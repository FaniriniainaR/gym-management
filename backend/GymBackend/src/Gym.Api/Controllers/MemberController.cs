using Gym.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Gym.Api.Controllers;

[ApiController]
[Route("api/members")]
public class MemberController : ControllerBase
{
    private readonly MemberService _memberService;

    public MemberController(MemberService memberService)
    {
        _memberService = memberService;
    }

    [Authorize(Roles = "Admin")]
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        var member = await _memberService.RegisterAsync(request.nom, request.prenom, request.phone, request.email);
        return Ok(member);
    }

    // GET /api/members/{id}
    //[Authorize(Roles = "Admin,User")]
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var member = await _memberService.GetByIdAsync(id);
        if (member == null)
            return NotFound(new { message = $"Member with id {id} not found" });

        return Ok(member);
    }

    // GET /api/members
    //[Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var members = await _memberService.GetAllAsync();
        return Ok(members);
    }


    public record RegisterRequest(string nom, string prenom, string phone, string email);
}
