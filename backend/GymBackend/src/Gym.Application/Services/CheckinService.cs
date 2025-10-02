using Gym.Core.Entities;
using Gym.Core.Interfaces;

namespace Gym.Application.Services
{
    public class CheckinService
    {
        private readonly ICheckinRepository _checkinRepo;
        private readonly IMemberRepository _memberRepo;
        private readonly ISubscriptionRepository _subscriptionRepo;

        public CheckinService(ICheckinRepository checkinRepo, IMemberRepository memberRepo, ISubscriptionRepository subscriptionRepo)
        {
            _checkinRepo = checkinRepo;
            _memberRepo = memberRepo;
            _subscriptionRepo = subscriptionRepo;
        }

        public async Task<bool> ProcessCheckinAsync(string qrHash)
        {
            // 1. Vérifie le cache (rapide)
            var cachedStatus = await _checkinRepo.GetCachedQrAsync(qrHash);
            if (cachedStatus == "valid") return true;
            if (cachedStatus == "invalid") return false;

            // 2. Vérifie si le membre existe
            var member = await _memberRepo.GetByQrAsync(qrHash);
            if (member == null)
            {
                await _checkinRepo.UpsertCacheAsync(qrHash, "invalid", TimeSpan.FromMinutes(10));
                return false;
            }

            // 3. Vérifie abonnement actif
            var subscription = await _subscriptionRepo.GetActiveSubscriptionAsync(member.member_id);
            if (subscription == null)
            {
                // pas d’abonnement valide → refuse
                await _checkinRepo.UpsertCacheAsync(qrHash, "invalid", TimeSpan.FromMinutes(10));
                return false;
            }

            // 4. Si tout est ok → log checkin
            var log = new CheckinLog
            {
                member_id = member.member_id,
                qr_hash = qrHash,
                scanned_at = DateTime.UtcNow
            };
            await _checkinRepo.InsertLogAsync(log);

            // 5. Mettre en cache le succès (10 minutes par ex.)
            await _checkinRepo.UpsertCacheAsync(qrHash, "valid", TimeSpan.FromMinutes(10));

            return true;
        }

    }
}
