using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using MomentsFreeze.Api.Models.Entities;

namespace MomentsFreeze.Api.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(MomentsFreezeDbContext context, IConfiguration config, ILogger logger)
    {
        try
        {
            await context.Database.EnsureCreatedAsync();

            // 1. Seed Admin User
            var adminEmail = config["AdminSeed:Email"] ?? "admin@momentsfreeze.com";
            var adminPassword = config["AdminSeed:Password"] ?? "freeze2026";
            var adminFullName = config["AdminSeed:FullName"] ?? "Moments Freeze Admin";

            if (!await context.AdminUsers.AnyAsync())
            {
                var admin = new AdminUser
                {
                    Email = adminEmail.ToLowerInvariant().Trim(),
                    FullName = adminFullName,
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword(adminPassword),
                    Role = "Admin",
                    CreatedAt = DateTime.UtcNow
                };

                await context.AdminUsers.AddAsync(admin);
                logger.LogInformation("Seeded default admin user: {Email}", adminEmail);
            }

            // 2. Seed Portfolio Projects
            if (!await context.PortfolioProjects.AnyAsync())
            {
                var sampleProjects = new List<PortfolioProject>
                {
                    new()
                    {
                        Title = "Sample Hospitality Story (placeholder)",
                        Client = "Lumina Dining & Lounge",
                        Industry = "Hospitality",
                        Service = "Visual Production & Social Media",
                        ThumbnailUrl = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
                        Featured = true,
                        Summary = "Dummy case study: a hospitality photoshoot and campaign layout. Replace with a real project.",
                        Challenge = "Despite outstanding cuisine, Lumina struggled with low weekday table bookings and an outdated online presence that failed to convey their exquisite interior ambiance.",
                        Solution = "We executed a multi-night cinema camera shoot capturing artisanal mixology, flame-grilled gastronomy, and the candlelit atmosphere. We launched a targeted Meta Reels campaign paired with a high-conversion table booking landing page.",
                        MetricLabel = "Weekend Bookings",
                        MetricValue = "+145%",
                        GalleryUrlsJson = JsonSerializer.Serialize(new[]
                        {
                            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                        }),
                        CompletionDate = "2026-03-15",
                        CreatedAt = DateTime.UtcNow
                    },
                    new()
                    {
                        Title = "Sample Property Film (placeholder)",
                        Client = "Haven Properties",
                        Industry = "Real Estate",
                        Service = "Commercial Video & Google Ads",
                        ThumbnailUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
                        Featured = true,
                        Summary = "Dummy case study: architectural photography and a short film still. Replace with a real project.",
                        Challenge = "Luxury estates were lingering on the regional market due to generic real estate photography and ineffective traditional print ads.",
                        Solution = "We deployed 4K drone cinematography and sunset interior walkthroughs, coupled with Google Search ads focused on luxury relocation keywords.",
                        MetricLabel = "Buyer Inquiries",
                        MetricValue = "+210%",
                        GalleryUrlsJson = JsonSerializer.Serialize(new[]
                        {
                            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                        }),
                        CompletionDate = "2026-05-10",
                        CreatedAt = DateTime.UtcNow
                    },
                    new()
                    {
                        Title = "Sample Retail Campaign (placeholder)",
                        Client = "Aurora Handcrafted Goods",
                        Industry = "Retail",
                        Service = "Branding, SEO & Social Ads",
                        ThumbnailUrl = "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80",
                        Featured = true,
                        Summary = "Dummy case study: product photography and digital marketing layout. Replace with a real project.",
                        Challenge = "Aurora faced heavy competition from national chains and struggled with low brand awareness among young affluent professionals seeking bespoke jewelry.",
                        Solution = "Crafted a timeless visual identity, shot macro jewelry photography showing artisan craftsmanship, and optimized their local Google Business profile.",
                        MetricLabel = "In-Store Foot Traffic",
                        MetricValue = "+165%",
                        GalleryUrlsJson = JsonSerializer.Serialize(new[]
                        {
                            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80"
                        }),
                        CompletionDate = "2026-07-22",
                        CreatedAt = DateTime.UtcNow
                    }
                };

                await context.PortfolioProjects.AddRangeAsync(sampleProjects);
                logger.LogInformation("Seeded default portfolio projects");
            }

            // 3. Seed Feedback Reviews
            if (!await context.FeedbackReviews.AnyAsync())
            {
                var sampleReviews = new List<FeedbackReview>
                {
                    new()
                    {
                        ClientName = "Julian Vance",
                        Role = "Managing Partner",
                        Company = "Lumina Dining & Lounge",
                        Industry = "Hospitality",
                        Quote = "Moments Freeze didn’t just create ads; they transformed how our entire city perceives our restaurant. Their 4K video shoot captured the soul of our dining room, and we’ve been fully booked every weekend since.",
                        Rating = 5,
                        AvatarUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                        Featured = true,
                        ServiceCategory = "Digital Marketing",
                        Recommendation = true,
                        CreatedAt = DateTime.UtcNow
                    },
                    new()
                    {
                        ClientName = "Elena Rostova",
                        Role = "Principal Broker",
                        Company = "Haven Properties",
                        Industry = "Real Estate",
                        Quote = "Their drone walkthroughs and targeted PPC campaigns are the gold standard. We sold two luxury estates within 30 days of launch that had previously sat on the market for six months.",
                        Rating = 5,
                        AvatarUrl = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
                        Featured = true,
                        ServiceCategory = "Short Films & Cinema Commercials",
                        Recommendation = true,
                        CreatedAt = DateTime.UtcNow
                    },
                    new()
                    {
                        ClientName = "Marcus Sterling",
                        Role = "Founder & Master Jeweler",
                        Company = "Aurora Handcrafted Goods",
                        Industry = "Retail",
                        Quote = "Working with Moments Freeze is like having an elite in-house creative agency. They took our boutique brand from a quiet local secret to the go-to jeweler for custom commissions across the region.",
                        Rating = 5,
                        AvatarUrl = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
                        Featured = true,
                        ServiceCategory = "Commercial Photoshoot",
                        Recommendation = true,
                        CreatedAt = DateTime.UtcNow
                    }
                };

                await context.FeedbackReviews.AddRangeAsync(sampleReviews);
                logger.LogInformation("Seeded default feedback testimonials");
            }

            await context.SaveChangesAsync();
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "An error occurred while seeding the database: {Message}", ex.Message);
        }
    }
}
