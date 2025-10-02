using Microsoft.Extensions.DependencyInjection;
using Gym.Core.Interfaces;
using Gym.Infrastructure.Repositories;
using Gym.Infrastructure.Entities;
using Gym.Infrastructure.Auth;

namespace Gym.Infrastructure
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddInfrastructure(this IServiceCollection services)
        {
            services.AddDbContext<GymDbContext>();

            services.AddScoped<IUserRepository, UserRepository>();
            services.AddScoped<IMemberRepository, MemberRepository>();
            services.AddScoped<ICheckinRepository, CheckinRepository>();

            // JWT generator
            services.AddScoped<JwtTokenGenerator>();

            return services;
        }
    }
}
