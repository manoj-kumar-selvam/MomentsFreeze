using System.ComponentModel.DataAnnotations;

namespace MomentsFreeze.Api.Models.DTOs;

public class MetricDto
{
    public string Label { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
}

public class PortfolioItemDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Client { get; set; } = string.Empty;
    public string Industry { get; set; } = "Retail";
    public string Service { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string Challenge { get; set; } = string.Empty;
    public string Solution { get; set; } = string.Empty;
    public string ThumbnailUrl { get; set; } = string.Empty;
    public bool Featured { get; set; }
    public List<MetricDto> Metrics { get; set; } = new();
    public List<string> GalleryUrls { get; set; } = new();
    public string CompletionDate { get; set; } = string.Empty;
}

public class CreatePortfolioDto
{
    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string Client { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Industry { get; set; } = "Retail";

    [Required]
    [MaxLength(150)]
    public string Service { get; set; } = "Visual Production & Social Media";

    public string Summary { get; set; } = string.Empty;
    public string Challenge { get; set; } = string.Empty;
    public string Solution { get; set; } = string.Empty;

    [Required]
    public string ThumbnailUrl { get; set; } = string.Empty;

    public bool Featured { get; set; } = true;
    public string MetricLabel { get; set; } = "Revenue Growth";
    public string MetricValue { get; set; } = "+180%";
    public List<string> GalleryUrls { get; set; } = new();
    public string? CompletionDate { get; set; }
}

public class UpdatePortfolioFeaturedDto
{
    public bool Featured { get; set; }
}
