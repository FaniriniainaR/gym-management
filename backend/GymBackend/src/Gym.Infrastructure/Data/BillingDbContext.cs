using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Gym.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Data
{
    public class BillingDbContext : DbContext
    {
        public BillingDbContext(DbContextOptions<BillingDbContext> options) : base(options) { }

        public DbSet<Plan> Plans => Set<Plan>();
        public DbSet<Subscription> Subscriptions => Set<Subscription>();
        public DbSet<Payment> Payments => Set<Payment>();

        protected override void OnModelCreating(ModelBuilder mb)
        {
            base.OnModelCreating(mb);

            mb.Entity<Plan>(e =>
            {
                e.ToTable("plans", schema: "billing");
                e.HasKey(p => p.plan_id);
                e.Property(p => p.plan_id).HasColumnName("plan_id");
                e.Property(p => p.name).HasColumnName("name");
                e.Property(p => p.price).HasColumnName("price");
                e.Property(p => p.duration_months).HasColumnName("duration_months");
            });

            mb.Entity<Subscription>(e =>
            {
                e.ToTable("subscriptions", schema: "billing");
                e.HasKey(s => s.subscription_id);
                e.Property(s => s.subscription_id).HasColumnName("subscription_id");
                e.Property(s => s.membre_id).HasColumnName("member_id");
                e.Property(s => s.plan_id).HasColumnName("plan_id");
                e.Property(s => s.start_date).HasColumnName("start_date");
                e.Property(s => s.end_date).HasColumnName("end_date");
                e.Property(s => s.status).HasColumnName("status");
            });

            mb.Entity<Payment>(e =>
            {
                e.ToTable("payments", schema: "billing");
                e.HasKey(p => p.payment_id);
                e.Property(p => p.payment_id).HasColumnName("payment_id");
                e.Property(p => p.subscription_id).HasColumnName("subscription_id");
                e.Property(p => p.amount).HasColumnName("amount");
                e.Property(p => p.method).HasColumnName("method");
                e.Property(p => p.status).HasColumnName("status");
                e.Property(p => p.timestamp).HasColumnName("created_at");
            });
        }
    }
}

