using Gym.Core.Entities;

namespace Gym.Core.Entities;  

public class User
{
    public Guid user_id { get; set; }
    public string username { get; set; } = null!;
    public string password_hash { get; set; } = null!;
    public string role { get; set; } = "member"; // Admin, Staff, etc
    public DateTime created_at { get; set; } = DateTime.UtcNow;
    public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
   
}