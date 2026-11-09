using Microsoft.EntityFrameworkCore;
using MomentsFreeze.Api.Models.Entities;

namespace MomentsFreeze.Api.Data;

public class MomentsFreezeDbContext : DbContext
{
    public MomentsFreezeDbContext(DbContextOptions<MomentsFreezeDbContext> options)
        : base(options)
    {
    }

    public DbSet<ConsultationLead> ConsultationLeads => Set<ConsultationLead>();
    public DbSet<FeedbackReview> FeedbackReviews => Set<FeedbackReview>();
    public DbSet<PortfolioProject> PortfolioProjects => Set<PortfolioProject>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ConsultationLead indexes
        modelBuilder.Entity<ConsultationLead>(entity =>
        {
            entity.HasIndex(e => e.CreatedAt);
            entity.HasIndex(e => e.Status);
            entity.HasIndex(e => e.Email);
        });

        // FeedbackReview indexes
        modelBuilder.Entity<FeedbackReview>(entity =>
        {
            entity.HasIndex(e => e.CreatedAt);
            entity.HasIndex(e => e.Featured);
        });

        // PortfolioProject indexes
        modelBuilder.Entity<PortfolioProject>(entity =>
        {
            entity.HasIndex(e => e.Industry);
            entity.HasIndex(e => e.Featured);
        });

        // AdminUser unique email
        modelBuilder.Entity<AdminUser>(entity =>
        {
            entity.HasIndex(e => e.Email).IsUnique();
        });
    }
}
