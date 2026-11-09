using System.ComponentModel.DataAnnotations;

namespace MomentsFreeze.Api.Models.Entities;

public class PortfolioProject
{
    [Key]
    public Guid Id { get; set; } = Guid.NewGuid();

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

    [MaxLength(2000)]
    public string Summary { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string Challenge { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string Solution { get; set; } = string.Empty;

    [MaxLength(500)]
    public string ThumbnailUrl { get; set; } = string.Empty;

    public bool Featured { get; set; } = true;

    [MaxLength(100)]
    public string MetricLabel { get; set; } = "Revenue Growth";

    [MaxLength(50)]
    public string MetricValue { get; set; } = "+180%";

    [MaxLength(4000)]
    public string GalleryUrlsJson { get; set; } = "[]";

    [MaxLength(50)]
    public string CompletionDate { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
