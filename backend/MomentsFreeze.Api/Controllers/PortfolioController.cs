using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomentsFreeze.Api.Data;
using MomentsFreeze.Api.Models.DTOs;
using MomentsFreeze.Api.Models.Entities;

namespace MomentsFreeze.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PortfolioController : ControllerBase
{
    private readonly MomentsFreezeDbContext _context;
    private readonly ILogger<PortfolioController> _logger;

    public PortfolioController(MomentsFreezeDbContext context, ILogger<PortfolioController> logger)
    {
        _context = context;
        _logger = logger;
    }

    /// <summary>
    /// Public endpoint: Retrieves all portfolio projects.
    /// </summary>
    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<IEnumerable<PortfolioItemDto>>> GetAllProjects()
    {
        var entities = await _context.PortfolioProjects
            .AsNoTracking()
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

        var results = entities.Select(MapToDto).ToList();
        return Ok(results);
    }

    /// <summary>
    /// Public endpoint: Retrieves a single portfolio project by ID.
    /// </summary>
    [HttpGet("{id:guid}")]
    [AllowAnonymous]
    public async Task<ActionResult<PortfolioItemDto>> GetProjectById(Guid id)
    {
        var project = await _context.PortfolioProjects.FindAsync(id);
        if (project == null)
        {
            return NotFound(new { message = $"Portfolio project {id} was not found." });
        }

        return Ok(MapToDto(project));
    }

    /// <summary>
    /// Admin endpoint: Adds a new portfolio case study.
    /// </summary>
    [HttpPost]
    [Authorize]
    public async Task<IActionResult> CreateProject([FromBody] CreatePortfolioDto dto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var project = new PortfolioProject
        {
            Title = dto.Title.Trim(),
            Client = dto.Client.Trim(),
            Industry = dto.Industry.Trim(),
            Service = dto.Service.Trim(),
            Summary = dto.Summary.Trim(),
            Challenge = dto.Challenge.Trim(),
            Solution = dto.Solution.Trim(),
            ThumbnailUrl = dto.ThumbnailUrl.Trim(),
            Featured = dto.Featured,
            MetricLabel = dto.MetricLabel.Trim(),
            MetricValue = dto.MetricValue.Trim(),
            GalleryUrlsJson = JsonSerializer.Serialize(dto.GalleryUrls ?? new List<string>()),
            CompletionDate = dto.CompletionDate ?? DateTime.UtcNow.ToString("yyyy-MM-dd"),
            CreatedAt = DateTime.UtcNow
        };

        await _context.PortfolioProjects.AddAsync(project);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetProjectById), new { id = project.Id }, MapToDto(project));
    }

    /// <summary>
    /// Admin endpoint: Toggles featured status of a case study.
    /// </summary>
    [HttpPatch("{id:guid}/featured")]
    [Authorize]
    public async Task<IActionResult> ToggleFeatured(Guid id, [FromBody] UpdatePortfolioFeaturedDto dto)
    {
        var project = await _context.PortfolioProjects.FindAsync(id);
        if (project == null)
        {
            return NotFound(new { message = $"Project with ID {id} was not found." });
        }

        project.Featured = dto.Featured;
        await _context.SaveChangesAsync();

        return Ok(MapToDto(project));
    }

    /// <summary>
    /// Admin endpoint: Deletes a portfolio case study.
    /// </summary>
    [HttpDelete("{id:guid}")]
    [Authorize]
    public async Task<IActionResult> DeleteProject(Guid id)
    {
        var project = await _context.PortfolioProjects.FindAsync(id);
        if (project == null)
        {
            return NotFound(new { message = $"Project with ID {id} was not found." });
        }

        _context.PortfolioProjects.Remove(project);
        await _context.SaveChangesAsync();

        return Ok(new { success = true, message = "Portfolio project deleted successfully." });
    }

    private static PortfolioItemDto MapToDto(PortfolioProject p)
    {
        List<string> gallery = new();
        try
        {
            if (!string.IsNullOrEmpty(p.GalleryUrlsJson))
            {
                gallery = JsonSerializer.Deserialize<List<string>>(p.GalleryUrlsJson) ?? new();
            }
        }
        catch
        {
            gallery = new();
        }

        return new PortfolioItemDto
        {
            Id = p.Id,
            Title = p.Title,
            Client = p.Client,
            Industry = p.Industry,
            Service = p.Service,
            Summary = p.Summary,
            Challenge = p.Challenge,
            Solution = p.Solution,
            ThumbnailUrl = p.ThumbnailUrl,
            Featured = p.Featured,
            Metrics = new List<MetricDto>
            {
                new() { Label = p.MetricLabel, Value = p.MetricValue }
            },
            GalleryUrls = gallery,
            CompletionDate = p.CompletionDate
        };
    }
}
