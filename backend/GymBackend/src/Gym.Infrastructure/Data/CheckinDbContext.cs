using Gym.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Data
{
    public class CheckinDbContext : DbContext
    {
        public CheckinDbContext(DbContextOptions<CheckinDbContext> options) : base(options) { }

        public DbSet<CheckinLog> CheckinLogs => Set<CheckinLog>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<CheckinLog>(entity =>
            {
                entity.ToTable("checkin_logs", "checkin"); // schéma.members
                entity.HasKey(c => c.log_id);
                entity.Property(c => c.qr_hash);
                entity.HasIndex(c => c.qr_hash).IsUnique();
            });
        }
    }
}
