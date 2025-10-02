using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Gym.Core.Entities;

namespace Gym.Core.Interfaces
{
    public interface IPlanRepository
    {
        Task<Plan> AddAsync(Plan plan);
        Task<IEnumerable<Plan>> ListAsync();
        Task<Plan?> GetByIdAsync(int id);
        Task UpdateAsync(Plan plan);
        Task DeleteAsync(int id);
    }
}

