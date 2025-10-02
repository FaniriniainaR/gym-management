using Gym.Application.Services;
using Gym.Core.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/billing/payments")]
public class PaymentsController : ControllerBase
{
    private readonly BillingService _billing;
    public PaymentsController(BillingService billing) { _billing = billing; }

    [Authorize(Roles = "Admin,Staff")]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Payment p)
    {
        var created = await _billing.CreatePaymentAsync(p);
        return CreatedAtAction(nameof(GetById), new { id = created.payment_id }, created);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        // would require repository exposure; omitted for brevity
        return Ok();
    }
}
