using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Gym.Infrastructure.Repositories
{
    public class PaymentRepository : IPaymentRepository
    {
        private readonly BillingDbContext _db;
        public PaymentRepository(BillingDbContext db) => _db = db;

        public async Task<Payment> AddAsync(Payment payment)
        {
            _db.Payments.Add(payment);
            await _db.SaveChangesAsync();
            return payment;
        }

        public async Task<Payment?> GetByIdAsync(Guid id) => await _db.Payments.FindAsync(id);
    }
}
