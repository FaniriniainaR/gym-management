using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Repositories
{
    public class MemberRepository : IMemberRepository
    {
        private readonly MembersDbContext _db;

        public MemberRepository(MembersDbContext db)
        {
            _db = db;
        }

        public async Task<Member?> FindAsync(Guid id) =>
            await _db.Members.FirstOrDefaultAsync(m => m.member_id == id);

        public async Task<Member?> GetByQrAsync(string qrHash) =>
            await _db.Members.FirstOrDefaultAsync(m => m.qr_hash == qrHash);

        public async Task<Member> InsertAsync(Member member)
        {
            _db.Members.Add(member);
            await _db.SaveChangesAsync();
            return member;
        }

        public async Task<IEnumerable<Member>> ToListAsync() => 
            await _db.Members.ToListAsync();
    }
}
