using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Repositories
{
    public class PlanRepository : IPlanRepository
    {
        private readonly BillingDbContext _db;
        public PlanRepository(BillingDbContext db) => _db = db;

        public async Task<Plan> AddAsync(Plan plan)
        {
            _db.Plans.Add(plan);
            await _db.SaveChangesAsync();
            return plan;
        }

        public async Task DeleteAsync(int id)
        {
            var p = await _db.Plans.FindAsync(id);
            if (p != null) { _db.Plans.Remove(p); await _db.SaveChangesAsync(); }
        }

        public async Task<Plan?> GetByIdAsync(int id) => await _db.Plans.FindAsync(id);

        public async Task<IEnumerable<Plan>> ListAsync() => await _db.Plans.ToListAsync();

        public async Task UpdateAsync(Plan plan)
        {
            _db.Plans.Update(plan);
            await _db.SaveChangesAsync();
        }
    }
}
