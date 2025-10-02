using Gym.Core.Entities;
namespace Gym.Core.Interfaces
{
    public interface IUserRepository
{
    Task<User?> GetByusernameAsync(string username);
    Task<User?> GetByIdAsync(Guid id);
    Task AddAsync(User user);
    Task SaveChangesAsync();
    // autres méthodes CRUD...
}
}
