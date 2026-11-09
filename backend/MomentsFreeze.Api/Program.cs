using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using MomentsFreeze.Api.Data;
using MomentsFreeze.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// Cloud Deployment Port Binding (e.g. Render, Railway, Cloud Run)
var cloudPort = Environment.GetEnvironmentVariable("PORT");
if (!string.IsNullOrEmpty(cloudPort))
{
    builder.WebHost.UseUrls($"http://*:{cloudPort}");
}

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

// 5. Configure Cross-Origin Resource Sharing (CORS) for Angular (Localhost & Production)
const string corsPolicyName = "MomentsFreezeAngularCors";
builder.Services.AddCors(options =>
{
    options.AddPolicy(corsPolicyName, policy =>
    {
        policy.SetIsOriginAllowed(origin =>
        {
            if (string.IsNullOrWhiteSpace(origin)) return false;
            try
            {
                var uri = new Uri(origin);
                return uri.Host == "localhost" 
                    || uri.Host == "127.0.0.1" 
                    || uri.Host.EndsWith("netlify.app", StringComparison.OrdinalIgnoreCase)
                    || uri.Host.EndsWith("vercel.app", StringComparison.OrdinalIgnoreCase)
                    || uri.Host.EndsWith("momentsfreeze.com", StringComparison.OrdinalIgnoreCase);
            }
            catch
            {
                return false;
            }
        })
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials();
    });
});

var app = builder.Build();

// 6. Database Initialization and Seeding (Only if SQL Server is configured)
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var logger = services.GetRequiredService<ILogger<Program>>();
    try
    {
        var defaultConn = builder.Configuration.GetConnectionString("DefaultConnection") ?? "";
        bool isLocalHost = defaultConn.Contains("localhost", StringComparison.OrdinalIgnoreCase)
            || defaultConn.Contains("127.0.0.1")
            || defaultConn.Contains("(localdb)", StringComparison.OrdinalIgnoreCase);

        // In cloud production (like Render), skip localhost SQL connection attempts if no remote DB is provided
        if (app.Environment.IsDevelopment() || (!isLocalHost && !string.IsNullOrWhiteSpace(defaultConn)))
        {
            var context = services.GetRequiredService<MomentsFreezeDbContext>();
            await DbInitializer.InitializeAsync(context, builder.Configuration, logger);
        }
        else
        {
            logger.LogInformation("🚀 Moments Freeze running in Serverless Zero-Database Mode on cloud host. Email gateway active!");
        }
    }
    catch (Exception ex)
    {
        logger.LogWarning("Database initialization skipped: {Message}", ex.Message);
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
