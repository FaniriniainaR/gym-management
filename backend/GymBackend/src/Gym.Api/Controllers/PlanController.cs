using Gym.Application.Services;
using Gym.Core.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/billing/plans")]
public class PlansController : ControllerBase
{
    private readonly BillingService _billing;
    public PlansController(BillingService billing) { _billing = billing; }

    [HttpGet]
    public async Task<IActionResult> Get() => Ok(await _billing.ListPlansAsync());

    //[Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] PlanCreatedDto plan)
    {
        var created = await _billing.CreatePlanAsync(plan.Name, plan.Pricen, plan.duration);

        return Ok(created);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var p = await _billing.GetPlanAsync(id);
        return p == null ? NotFound() : Ok(p);
    }

    public record PlanCreatedDto(string Name, long Pricen, int duration);

}

