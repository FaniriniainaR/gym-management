using Gym.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Data
{
    public class MembersDbContext : DbContext
    {
        public MembersDbContext(DbContextOptions<MembersDbContext> options) : base(options) { }

        public DbSet<Member> Members => Set<Member>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Member>(entity =>
            {
                entity.ToTable("members", "members"); // schéma.members
                entity.HasKey(m => m.member_id);
                entity.Property(m => m.phone).HasDefaultValue("N/A");
                entity.HasIndex(m => m.qr_hash).IsUnique();
            });
        }
    }
}
