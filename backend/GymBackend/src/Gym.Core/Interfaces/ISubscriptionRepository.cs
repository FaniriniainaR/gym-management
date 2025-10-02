using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Gym.Core.Entities;

namespace Gym.Core.Interfaces
{
    public interface ISubscriptionRepository
    {
        Task<Subscription> AddAsync(Subscription sub);
        Task<Subscription?> GetByIdAsync(Guid id);
        Task<List<Subscription?>> GetByMemberAsync(Guid memberId);
        Task<Subscription?> GetActiveSubscriptionAsync(Guid memberId);
        Task<IEnumerable<Subscription>> ListByMemberAsync(Guid memberId);
        Task UpdateAsync(Subscription sub);
    }
}

