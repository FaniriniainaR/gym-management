using Gym.Core.Entities;
using Gym.Core.Interfaces;

namespace Gym.Application.Services
{
    public class BillingService
    {
        private readonly IPlanRepository _planRepo;
        private readonly ISubscriptionRepository _subRepo;
        private readonly IPaymentRepository _payRepo;

        public BillingService(IPlanRepository planRepo, ISubscriptionRepository subRepo, IPaymentRepository payRepo)
        {
            _planRepo = planRepo;
            _subRepo = subRepo;
            _payRepo = payRepo;
        }

        // Plans
        public Task<IEnumerable<Plan>> ListPlansAsync() => _planRepo.ListAsync();
        public Task<Plan> CreatePlanAsync(string name, long price, int duration) 
        {
            //var planId = Guid.NewGuid();
            var plan = new Plan
            {
                name = name,
                price = price,
                duration_months = duration
            };
            
            return _planRepo.AddAsync(plan); 
        }
        public Task<Plan?> GetPlanAsync(int id) => _planRepo.GetByIdAsync(id);
        public Task UpdatePlanAsync(Plan plan) => _planRepo.UpdateAsync(plan);

        // Subscriptions
        public async Task<Subscription> CreateSubscriptionAsync(Guid memberId, int planId)
        {
            var plan = await _planRepo.GetByIdAsync(planId) ?? throw new Exception("Plan not found");
            var start = DateTime.UtcNow.Date;
            var end = start.AddMonths(plan.duration_months).AddDays(-1);

            var sub = new Subscription
            {
                subscription_id = Guid.NewGuid(),
                membre_id = memberId,
                plan_id = planId,
                start_date = start,
                end_date = end,
                status = "active"
            };
            return await _subRepo.AddAsync(sub);
        }

        public Task<Subscription?> GetActiveSubscriptionAsync(Guid memberId) => _subRepo.GetActiveSubscriptionAsync(memberId);

        // Payments (simple)
        public Task<Payment> CreatePaymentAsync(Payment p)
        {
            return _payRepo.AddAsync(p);
        }
    }
}
