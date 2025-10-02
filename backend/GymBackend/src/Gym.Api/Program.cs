using Gym.Application.Services;
using Gym.Core.Interfaces;
using Gym.Infrastructure;
using Gym.Infrastructure.Auth;
using Gym.Infrastructure.Data;
using Gym.Infrastructure.Entities;
using Gym.Infrastructure.Repositories;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// ------------------------------
// Configuration DB PostgreSQL
// ------------------------------
var defaultConnection = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<GymDbContext>(options =>
    options.UseNpgsql(defaultConnection));

builder.Services.AddDbContext<CheckinDbContext>(options =>
    options.UseNpgsql(defaultConnection));

builder.Services.AddDbContext<MembersDbContext>(options =>
    options.UseNpgsql(defaultConnection));

builder.Services.AddDbContext<UsersDbContext>(options =>
    options.UseNpgsql(defaultConnection));

builder.Services.AddDbContext<BillingDbContext>(options => 
    options.UseNpgsql(defaultConnection));

// ------------------------------
// JWT Settings
// ------------------------------
var jwtSection = builder.Configuration.GetSection("Jwt");
var secret = jwtSection["Key"];
if (string.IsNullOrEmpty(secret))
    throw new Exception("JWT Key is not configured in appsettings.json!");

var expiryMinutes = int.Parse(jwtSection["ExpiryMinutes"] ?? "60");

// ------------------------------
// Infrastructure DI (Repositories)
// ------------------------------
builder.Services.AddScoped<ICheckinRepository, CheckinRepository>();
builder.Services.AddScoped<IMemberRepository, MemberRepository>();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IPlanRepository, PlanRepository>();
builder.Services.AddScoped<ISubscriptionRepository, SubscriptionRepository>();
builder.Services.AddScoped<IPaymentRepository, PaymentRepository>();

// ------------------------------
// Application DI (Services)
// ------------------------------
builder.Services.AddScoped<AuthService>(sp =>
    new AuthService(
        sp.GetRequiredService<IUserRepository>(),
        new JwtTokenGenerator(secret, expiryMinutes)
    )
);
builder.Services.AddScoped<MemberService>();
builder.Services.AddScoped<CheckinService>();
builder.Services.AddScoped<BillingService>();
builder.Services.AddScoped<SubscriptionService>();


// ------------------------------
// Authentication
// ------------------------------
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSection["Issuer"],
        ValidAudience = jwtSection["Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret))
    };
});

// ------------------------------
// Controllers & Swagger
// ------------------------------
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.CustomSchemaIds(type =>
    {
        // Utilise le nom complet du type pour éviter les collisions
        return type.FullName?.Replace("+", ".") ?? type.Name;
    });
});


var app = builder.Build();

// ------------------------------
// Middleware
// ------------------------------
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
