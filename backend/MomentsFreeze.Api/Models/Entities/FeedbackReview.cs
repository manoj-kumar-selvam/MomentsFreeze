using System.ComponentModel.DataAnnotations;

namespace MomentsFreeze.Api.Models.Entities;

public class FeedbackReview
{
    [Key]
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required]
    [MaxLength(150)]
    public string ClientName { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Role { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string Company { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Industry { get; set; } = string.Empty;

    [Required]
    [MaxLength(2000)]
    public string Quote { get; set; } = string.Empty;

    [Range(1, 5)]
    public int Rating { get; set; } = 5;

    [MaxLength(500)]
    public string? AvatarUrl { get; set; }

    [MaxLength(500)]
    public string? VideoUrl { get; set; }

    public bool Featured { get; set; } = true;

    [MaxLength(100)]
    public string ServiceCategory { get; set; } = "Digital Marketing";

    public bool Recommendation { get; set; } = true;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
