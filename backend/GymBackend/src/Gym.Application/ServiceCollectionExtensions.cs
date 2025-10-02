using Microsoft.Extensions.DependencyInjection;
using Gym.Application.Services;

namespace Gym.Application
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {
            services.AddScoped<AuthService, AuthService>();
            services.AddScoped<MemberService, MemberService>();
            services.AddScoped<CheckinService, CheckinService>();

            return services;
        }
    }
}
