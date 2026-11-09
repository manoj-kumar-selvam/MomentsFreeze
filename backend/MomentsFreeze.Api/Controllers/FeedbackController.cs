using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomentsFreeze.Api.Data;
using MomentsFreeze.Api.Models.DTOs;
using MomentsFreeze.Api.Models.Entities;
using MomentsFreeze.Api.Services;

namespace MomentsFreeze.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FeedbackController : ControllerBase
{
    private readonly MomentsFreezeDbContext _context;
    private readonly IEmailService _emailService;
    private readonly ILogger<FeedbackController> _logger;

    public FeedbackController(
        MomentsFreezeDbContext context,
        IEmailService emailService,
        ILogger<FeedbackController> logger)
    {
        _context = context;
        _emailService = emailService;
        _logger = logger;
    }

    /// <summary>
    /// Public endpoint: Submits client feedback & rating.
    /// Triggers admin notification email to smanojkumarselvam@gmail.com.
    /// </summary>
    [HttpPost]
    [AllowAnonymous]
    public async Task<IActionResult> SubmitFeedback([FromBody] FeedbackRequestDto dto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var review = new FeedbackReview
        {
            ClientName = dto.ClientName.Trim(),
            Role = dto.Role?.Trim() ?? "Client Partner",
            Company = dto.Company.Trim(),
            Industry = dto.ServiceCategory?.Trim() ?? "Creative & Marketing",
            Quote = dto.Quote.Trim(),
            Rating = dto.Rating,
            AvatarUrl = dto.AvatarUrl ?? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
            Featured = true,
            ServiceCategory = dto.ServiceCategory?.Trim() ?? "Digital Marketing",
            Recommendation = dto.Recommendation,
            CreatedAt = DateTime.UtcNow
        };

        await _context.FeedbackReviews.AddAsync(review);
        await _context.SaveChangesAsync();

        _logger.LogInformation("New feedback submitted by {ClientName} ({Company})", review.ClientName, review.Company);

        _ = Task.Run(async () =>
        {
            try
            {
                await _emailService.SendAdminFeedbackAlertAsync(review);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Background error sending feedback alert for review {Id}", review.Id);
            }
        });

        return Ok(new
        {
            success = true,
            message = "Thank you! Your feedback has been received and added to our showcase.",
            review = new FeedbackResponseDto
            {
                Id = review.Id,
                ClientName = review.ClientName,
                Role = review.Role,
                Company = review.Company,
                Industry = review.Industry,
                Quote = review.Quote,
                Rating = review.Rating,
                AvatarUrl = review.AvatarUrl,
                Featured = review.Featured,
                ServiceCategory = review.ServiceCategory,
                Recommendation = review.Recommendation,
                CreatedAt = review.CreatedAt
            }
        });
    }

    /// <summary>
    /// Public endpoint: Lists all approved client testimonials.
    /// </summary>
    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<IEnumerable<FeedbackResponseDto>>> GetFeedback()
    {
        var reviews = await _context.FeedbackReviews
            .AsNoTracking()
            .OrderByDescending(r => r.CreatedAt)
            .Select(r => new FeedbackResponseDto
            {
                Id = r.Id,
                ClientName = r.ClientName,
                Role = r.Role,
                Company = r.Company,
                Industry = r.Industry,
                Quote = r.Quote,
                Rating = r.Rating,
                AvatarUrl = r.AvatarUrl,
                VideoUrl = r.VideoUrl,
                Featured = r.Featured,
                ServiceCategory = r.ServiceCategory,
                Recommendation = r.Recommendation,
                CreatedAt = r.CreatedAt
            })
            .ToListAsync();

        return Ok(reviews);
    }

    /// <summary>
    /// Admin endpoint: Deletes a feedback testimonial.
    /// </summary>
    [HttpDelete("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> DeleteFeedback(Guid id)
    {
        var review = await _context.FeedbackReviews.FindAsync(id);
        if (review == null)
        {
            return NotFound(new { message = $"Review with ID {id} was not found." });
        }

        _context.FeedbackReviews.Remove(review);
        await _context.SaveChangesAsync();

        return Ok(new { success = true, message = "Feedback review deleted successfully." });
    }
}
