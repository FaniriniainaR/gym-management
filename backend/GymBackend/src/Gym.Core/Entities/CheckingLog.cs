namespace Gym.Core.Entities; 

public class CheckinLog
{
    public long log_id { get; set; }
    public Guid? member_id { get; set; }
    public string qr_hash { get; set; } = null!;
    public DateTime scanned_at { get; set; } = DateTime.UtcNow;
    public string source { get; set; } = "online";
    public string result { get; set; } = null!;
}