using Gym.Core.Entities;

namespace Gym.Core.Entities;

public class RefreshToken
{
    public long Id { get; set; }
    public Guid user_id { get; set; }
    public string Token { get; set; } = null!;
    public DateTime ExpiresAt { get; set; }
    public bool Revoked { get; set; } = false;
    public User User { get; set; } = null!;
}
