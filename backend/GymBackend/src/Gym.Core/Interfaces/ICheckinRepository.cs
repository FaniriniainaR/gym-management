using Gym.Core.Entities;

namespace Gym.Core.Interfaces
{
    public interface ICheckinRepository
    {
        Task InsertLogAsync(CheckinLog log);
        Task UpsertCacheAsync(string qrHash, string status, TimeSpan ttl);
        Task<string?> GetCachedQrAsync(string qrHash);
    }
}
