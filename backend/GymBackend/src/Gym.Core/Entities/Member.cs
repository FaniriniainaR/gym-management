namespace Gym.Core.Entities;


public class Member
{
    public Guid member_id { get; set; }
    public string nom { get; set; } = null!;
    public string prenom { get; set; } = null!;
    public string phone { get; set; } = null!;
    public string? email { get; set; }
    public string qr_hash { get; set; } = null!;
    public bool is_active { get; set; } = true;
    public DateTime created_at { get; set; } = DateTime.UtcNow;
}