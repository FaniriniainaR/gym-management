using System.Security.Cryptography;
using System.Text;
using Gym.Core.Entities;
using Gym.Core.Interfaces;

namespace Gym.Application.Services
{
    public class MemberService
    {
        private readonly IMemberRepository _repo;

        public MemberService(IMemberRepository repo)
        {
            _repo = repo;
        }

        public async Task<Member> RegisterAsync(string nom, string prenom, string phone, string? email)
        {
            var memberId = Guid.NewGuid();
            var qrHash = Convert.ToHexString(
                SHA256.HashData(Encoding.UTF8.GetBytes(memberId + DateTime.UtcNow.ToString()))
            );

            var member = new Member
            {
                member_id = memberId,
                nom = nom,
                prenom = prenom,
                phone = phone,
                email = email,
                qr_hash = qrHash
            };

            return await _repo.InsertAsync(member);
        }

        public Task<Member?> GetByQrAsync(string qrHash) => _repo.GetByQrAsync(qrHash);

        public async Task<Member?> GetByIdAsync(Guid id)
        {
            return await _repo.FindAsync(id);
        }

        public async Task<IEnumerable<Member>> GetAllAsync()
        {
            return await _repo.ToListAsync();
        }


        public async Task RegisterAsync(string fullName, object prenom, string email)
        {
            throw new NotImplementedException();
        }
    }
}
