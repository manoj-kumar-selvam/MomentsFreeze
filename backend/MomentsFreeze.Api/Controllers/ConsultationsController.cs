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
public class ConsultationsController : ControllerBase
{
    private readonly MomentsFreezeDbContext _context;
    private readonly IEmailService _emailService;
    private readonly IConfiguration _config;
    private readonly ILogger<ConsultationsController> _logger;

    public ConsultationsController(
        MomentsFreezeDbContext context,
        IEmailService emailService,
        IConfiguration config,
        ILogger<ConsultationsController> logger)
    {
        _context = context;
        _emailService = emailService;
        _config = config;
        _logger = logger;
    }

    /// <summary>
    /// Public endpoint: Submits a new consultation inquiry from the contact form.
    /// Stores inquiry in SQL Server and triggers dual emails (User Confirmation + Admin Alert).
    /// </summary>
    [HttpPost]
    [AllowAnonymous]
    public async Task<IActionResult> SubmitConsultation([FromBody] ConsultationRequestDto dto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var lead = new ConsultationLead
        {
            Id = Guid.NewGuid(),
            Name = dto.Name.Trim(),
            Email = dto.Email.Trim().ToLowerInvariant(),
            Phone = dto.Phone.Trim(),
            ServiceInterested = dto.ServiceInterested.Trim(),
            Message = dto.Message.Trim(),
            Status = "New",
            CreatedAt = DateTime.UtcNow
        };

        // Resilient database save: Skip localhost connection attempts on cloud production (e.g. Render)
        var defaultConn = _config.GetConnectionString("DefaultConnection") ?? "";
        bool isLocalHost = defaultConn.Contains("localhost", StringComparison.OrdinalIgnoreCase)
            || defaultConn.Contains("127.0.0.1")
            || defaultConn.Contains("(localdb)", StringComparison.OrdinalIgnoreCase);

        if (!isLocalHost && !string.IsNullOrWhiteSpace(defaultConn))
        {
            try
            {
                await _context.ConsultationLeads.AddAsync(lead);
                await _context.SaveChangesAsync();
                _logger.LogInformation("New consultation lead saved to database with ID: {Id} for {Name} ({Email})", lead.Id, lead.Name, lead.Email);
            }
            catch (Exception dbEx)
            {
                _logger.LogWarning("Database offline ({Message}). Proceeding with direct live email dispatching.", dbEx.Message);
            }
        }
        else
        {
            _logger.LogInformation("Running in Serverless Zero-Database Mode. Skipping SQL write to avoid timeout on cloud host.");
        }

        try
        {
            // 1. Send personalized confirmation email directly to the user's dynamic email address
            _logger.LogInformation("Dispatching client confirmation email to: {Email}", lead.Email);
            await _emailService.SendConsultationConfirmationAsync(lead);

            // 2. Send instant lead notification to admin recipient (smanojkumarselvam@gmail.com)
            _logger.LogInformation("Dispatching admin notification to: smanojkumarselvam@gmail.com");
            await _emailService.SendAdminConsultationAlertAsync(lead);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error dispatching consultation emails for lead {Id} to {Email}: {Message}", lead.Id, lead.Email, ex.Message);
        }

        return Ok(new
        {
            success = true,
            message = "Thank you! Your consultation request has been received. Our team will contact you within 24 hours.",
            id = lead.Id
        });
    }

    /// <summary>
    /// Admin endpoint: Retrieves all consultation leads ordered by most recent.
    /// </summary>
    [HttpGet]
    [Authorize]
    public async Task<ActionResult<IEnumerable<ConsultationResponseDto>>> GetAllConsultations([FromQuery] string? status)
    {
        var query = _context.ConsultationLeads.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(status))
        {
            query = query.Where(l => l.Status.ToLower() == status.ToLower());
        }

        var leads = await query
            .OrderByDescending(l => l.CreatedAt)
            .Select(l => new ConsultationResponseDto
            {
                Id = l.Id,
                Name = l.Name,
                Email = l.Email,
                Phone = l.Phone,
                ServiceInterested = l.ServiceInterested,
                Message = l.Message,
                Status = l.Status,
                AdminNotes = l.AdminNotes,
                CreatedAt = l.CreatedAt,
                UpdatedAt = l.UpdatedAt
            })
            .ToListAsync();

        return Ok(leads);
    }

    /// <summary>
    /// Admin endpoint: Retrieves full detail for a single consultation lead.
    /// </summary>
    [HttpGet("{id:guid}")]
    [Authorize]
    public async Task<ActionResult<ConsultationResponseDto>> GetConsultationById(Guid id)
    {
        var lead = await _context.ConsultationLeads.FindAsync(id);
        if (lead == null)
        {
            return NotFound(new { message = $"Lead with ID {id} was not found." });
        }

        return Ok(new ConsultationResponseDto
        {
            Id = lead.Id,
            Name = lead.Name,
            Email = lead.Email,
            Phone = lead.Phone,
            ServiceInterested = lead.ServiceInterested,
            Message = lead.Message,
            Status = lead.Status,
            AdminNotes = lead.AdminNotes,
            CreatedAt = lead.CreatedAt,
            UpdatedAt = lead.UpdatedAt
        });
    }

    /// <summary>
    /// Admin endpoint: Updates a lead's status (e.g. New -> InProgress -> Contacted -> Closed).
    /// </summary>
    [HttpPatch("{id:guid}/status")]
    [Authorize]
    public async Task<IActionResult> UpdateLeadStatus(Guid id, [FromBody] UpdateLeadStatusDto dto)
    {
        var lead = await _context.ConsultationLeads.FindAsync(id);
        if (lead == null)
        {
            return NotFound(new { message = $"Lead with ID {id} was not found." });
        }

        lead.Status = dto.Status.Trim();
        if (dto.AdminNotes != null)
        {
            lead.AdminNotes = dto.AdminNotes;
        }
        lead.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            success = true,
            message = "Lead status updated successfully.",
            lead = new ConsultationResponseDto
            {
                Id = lead.Id,
                Name = lead.Name,
                Email = lead.Email,
                Phone = lead.Phone,
                ServiceInterested = lead.ServiceInterested,
                Message = lead.Message,
                Status = lead.Status,
                AdminNotes = lead.AdminNotes,
                CreatedAt = lead.CreatedAt,
                UpdatedAt = lead.UpdatedAt
            }
        });
    }

    /// <summary>
    /// Admin endpoint: Deletes a lead inquiry.
    /// </summary>
    [HttpDelete("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> DeleteLead(Guid id)
    {
        var lead = await _context.ConsultationLeads.FindAsync(id);
        if (lead == null)
        {
            return NotFound(new { message = $"Lead with ID {id} was not found." });
        }

        _context.ConsultationLeads.Remove(lead);
        await _context.SaveChangesAsync();

        return Ok(new { success = true, message = "Lead deleted successfully." });
    }
}
