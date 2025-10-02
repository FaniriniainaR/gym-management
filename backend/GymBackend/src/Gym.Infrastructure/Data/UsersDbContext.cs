using Gym.Core.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Gym.Infrastructure.Data
{
    public class UsersDbContext : DbContext
    {
        public UsersDbContext(DbContextOptions<UsersDbContext> options) : base(options) { }

        public DbSet<User> Users => Set<User>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>(entity =>
            {
                entity.ToTable("users", "auth"); // correspond exactement à la table dans Postgres
                entity.HasKey(u => u.user_id);
                entity.Property(u => u.user_id).HasColumnName("user_id");
                entity.Property(u => u.username).HasColumnName("username");
                entity.Property(u => u.password_hash).HasColumnName("password_hash");
                entity.Property(u => u.role).HasColumnName("role");

                entity.HasIndex(u => u.username).IsUnique();
            });
        }
    }
}
