using Gym.Core.Entities;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Auth;
using Microsoft.AspNetCore.Identity;

namespace Gym.Application.Services;

public class AuthService
{
    private readonly IUserRepository _userRepo;
    private readonly JwtTokenGenerator _jwtGen;
    private readonly PasswordHasher<User> _hasher;

    public AuthService(IUserRepository userRepo, JwtTokenGenerator jwtGen)
    {
        _userRepo = userRepo;
        _jwtGen = jwtGen;
        _hasher = new PasswordHasher<User>();
    }

    public async Task<User> RegisterAsync(string username, string password, string role = "User")
    {
        var existing = await _userRepo.GetByusernameAsync(username);
        if (existing != null) throw new Exception("username already exists");

        var user = new User
        {
            user_id = Guid.NewGuid(),
            username = username,
            role = role
        };

        user.password_hash = _hasher.HashPassword(user, password);

        await _userRepo.AddAsync(user);
        return user;
    }

    public async Task<string> LoginAsync(string username, string password)
    {
        var user = await _userRepo.GetByusernameAsync(username);
        if (user == null) throw new Exception("Invalid credentials");

        var result = _hasher.VerifyHashedPassword(user, user.password_hash, password);
        if (result == PasswordVerificationResult.Failed)
            throw new Exception("Invalid credentials");

        return _jwtGen.GenerateToken(user);
    }
}
