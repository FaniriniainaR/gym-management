using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using StackExchange.Redis;

namespace Gym.Infrastructure.Repositories
{
    public class CheckinRepository : ICheckinRepository
    {
        private readonly CheckinDbContext _db;
        private readonly IDatabase? _cache;

        public CheckinRepository(CheckinDbContext db, IConnectionMultiplexer? redis = null)
        {
            _db = db;
            _cache = redis?.GetDatabase();
        }

        public async Task InsertLogAsync(CheckinLog log)
        {
            _db.CheckinLogs.Add(log);
            await _db.SaveChangesAsync();
        }

        public async Task UpsertCacheAsync(string qrHash, string status, TimeSpan ttl)
        {
            if (_cache != null)
                await _cache.StringSetAsync(qrHash, status, ttl);
        }

        public async Task<string?> GetCachedQrAsync(string qrHash)
        {
            if (_cache == null)
                return null;

            RedisValue value = await _cache.StringGetAsync(qrHash);
            return value.HasValue ? value.ToString() : null;
        }

    }
}
