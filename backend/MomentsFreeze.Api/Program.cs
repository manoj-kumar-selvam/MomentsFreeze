using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using MomentsFreeze.Api.Data;
using MomentsFreeze.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Configure Services & Controllers
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
    });

// 2. Configure Database Context (SQL Server with resilient retry policy)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? builder.Configuration.GetConnectionString("FallbackConnection")
    ?? "Server=localhost\\SQLEXPRESS;Database=MomentsFreezeDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true";

builder.Services.AddDbContext<MomentsFreezeDbContext>(options =>
{
    options.UseSqlServer(connectionString, sqlOptions =>
    {
        sqlOptions.EnableRetryOnFailure(
            maxRetryCount: 3,
            maxRetryDelay: TimeSpan.FromSeconds(5),
            errorNumbersToAdd: null);
    });
});

// 3. Register Custom Domain Services
builder.Services.AddScoped<IEmailService, MailKitEmailService>();
builder.Services.AddScoped<IAuthService, AuthService>();

// 4. Configure JWT Bearer Authentication
var jwtSecret = builder.Configuration["JwtSettings:Secret"] 
    ?? "MomentsFreezeLuxuryCreativeAgencySecretKey2026!SecuredJWTTokenWithHighEntropyKey#";
var jwtIssuer = builder.Configuration["JwtSettings:Issuer"] ?? "MomentsFreezeApi";
var jwtAudience = builder.Configuration["JwtSettings:Audience"] ?? "MomentsFreezeApp";

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.RequireHttpsMetadata = false; // set to true in production with SSL
    options.SaveToken = true;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtIssuer,
        ValidAudience = jwtAudience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret)),
        ClockSkew = TimeSpan.FromMinutes(5)
    };
});

builder.Services.AddAuthorization();

// 5. Configure Cross-Origin Resource Sharing (CORS) for Angular
const string corsPolicyName = "MomentsFreezeAngularCors";
builder.Services.AddCors(options =>
{
    options.AddPolicy(corsPolicyName, policy =>
    {
        policy.WithOrigins("http://localhost:4200", "https://localhost:4200", "http://127.0.0.1:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

var app = builder.Build();

// 6. Database Initialization and Seeding
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    try
    {
        var context = services.GetRequiredService<MomentsFreezeDbContext>();
        await DbInitializer.InitializeAsync(context, builder.Configuration, logger);
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "Failed to initialize and seed database on startup: {Message}", ex.Message);
    }
}

// 7. Configure HTTP Request Pipeline
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.UseRouting();

app.UseCors(corsPolicyName);

app.UseAuthentication();
app.UseAuthorization();

// Health check endpoint
app.MapGet("/api/health", () => Results.Ok(new
{
    status = "Healthy",
    service = "Moments Freeze Luxury Marketing .NET 10 API",
    framework = ".NET 10 LTS",
    timestamp = DateTime.UtcNow
}));

app.MapControllers();

app.Run();
