using Gym.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Entities;  
// Gym.Infrastructure/GymDbContext.cs


public class GymDbContext : DbContext
{
    public GymDbContext(DbContextOptions<GymDbContext> opts) : base(opts) {}

    public DbSet<User> Users => Set<User>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<Member> Members => Set<Member>();
    public DbSet<CheckinLog> CheckinLogs => Set<CheckinLog>();

    protected override void OnModelCreating(ModelBuilder mb)
    {
        base.OnModelCreating(mb);

        mb.HasPostgresExtension("pgcrypto"); // si tu utilises gen_random_uuid

        mb.Entity<User>(entity =>
        {
            entity.ToTable("users", "auth"); // correspond exactement à la table dans Postgres
            entity.HasKey(u => u.user_id);
            entity.Property(u => u.user_id).HasColumnName("user_id");
            entity.Property(u => u.username).HasColumnName("username");
            entity.Property(u => u.password_hash).HasColumnName("password_hash");
            entity.Property(u => u.role).HasColumnName("role");

            entity.HasIndex(u => u.username).IsUnique();
        });

        mb.Entity<RefreshToken>().HasKey(rt => rt.Id);

        mb.Entity<Member>().HasKey(m => m.member_id);
        mb.Entity<Member>().HasIndex(m => m.qr_hash).IsUnique();

        mb.Entity<CheckinLog>().HasKey(c => c.log_id);
        mb.Entity<CheckinLog>().HasIndex(c => c.scanned_at);
        mb.Entity<CheckinLog>().HasIndex(c => new { c.member_id, c.scanned_at });
    }
}
