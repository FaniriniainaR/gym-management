using Gym.Core.Entities;

namespace Gym.Core.Interfaces
{
    public interface IMemberRepository
    {
        Task<Member?> FindAsync(Guid id);
        Task<Member?> GetByQrAsync(string qrHash);
        Task<Member> InsertAsync(Member member);
        Task<IEnumerable<Member>> ToListAsync();
    }
}
