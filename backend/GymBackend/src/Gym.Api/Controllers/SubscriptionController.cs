using Gym.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/subscriptions")]
public class SubscriptionController : ControllerBase
{
    private readonly SubscriptionService _subscriptionService;

    public SubscriptionController(SubscriptionService subscriptionService)
    {
        _subscriptionService = subscriptionService;
    }

    [HttpPost("create")]
    public async Task<IActionResult> Create([FromBody] CreateSubscriptionRequest req)
    {
        var subscription = await _subscriptionService.CreateAsync(
            req.MemberId, req.PlanId, req.StartDate, req.EndDate);

        return Ok(subscription);
    }

    [HttpGet("member/{memberId}")]
    public async Task<IActionResult> GetByMember(Guid memberId)
    {
        var subs = await _subscriptionService.GetByMemberAsync(memberId);
        return Ok(subs);
    }

    public record CreateSubscriptionRequest(Guid MemberId, int PlanId, DateTime StartDate, DateTime EndDate);
}

