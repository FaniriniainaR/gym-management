using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Gym.Application.Services
{
    public class SubscriptionService
    {
        private readonly ISubscriptionRepository _subscriptionRepo;

        public SubscriptionService(ISubscriptionRepository subscriptionRepo)
        {
            _subscriptionRepo = subscriptionRepo;
        }

        public async Task<Subscription> CreateAsync(Guid memberId, int plan, DateTime start, DateTime end)
        {
            var subscription = new Subscription
            {
                subscription_id = Guid.NewGuid(),
                membre_id = memberId,
                start_date = start,
                end_date = end,
                plan_id = plan,
                status = "Active"
            };

            await _subscriptionRepo.AddAsync(subscription);
            return subscription;
        }

        public async Task<List<Subscription>> GetByMemberAsync(Guid memberId)
        {
            return await _subscriptionRepo.GetByMemberAsync(memberId);
        }
        public async Task CheckAndUpdateStatusAsync(Subscription subscription)
        {
            if (subscription.end_date < DateTime.UtcNow)
            {
                subscription.status = "Expired";
                await _subscriptionRepo.UpdateAsync(subscription);
            }
        }
    }

}
