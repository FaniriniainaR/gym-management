using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Repositories
{
    public class SubscriptionRepository : ISubscriptionRepository
    {
        private readonly BillingDbContext _db;
        public SubscriptionRepository(BillingDbContext db) => _db = db;

        public async Task<Subscription> AddAsync(Subscription sub)
        {
            _db.Subscriptions.Add(sub);
            await _db.SaveChangesAsync();
            return sub;
        }

        public async Task<Subscription?> GetByIdAsync(Guid id) => await _db.Subscriptions.FindAsync(id);

        public async Task<List<Subscription>> GetByMemberAsync(Guid memberId)
        {
            return await _db.Subscriptions
                .Where(s => s.membre_id == memberId)
                .ToListAsync();
        }


        public async Task<Subscription?> GetActiveSubscriptionAsync(Guid memberId)
        {
            return await _db.Subscriptions
                .Where(s => s.membre_id == memberId
                         && s.start_date <= DateTime.UtcNow
                         && s.end_date >= DateTime.UtcNow
                         && s.status == "Active")
                .FirstOrDefaultAsync();
        }

        public async Task<IEnumerable<Subscription>> ListByMemberAsync(Guid memberId)
            => await _db.Subscriptions.Where(s => s.membre_id == memberId).ToListAsync();

        public async Task UpdateAsync(Subscription sub) { _db.Subscriptions.Update(sub); await _db.SaveChangesAsync(); }

    }
}
