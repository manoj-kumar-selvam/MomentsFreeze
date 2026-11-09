using System.ComponentModel.DataAnnotations;

namespace MomentsFreeze.Api.Models.DTOs;

public class FeedbackRequestDto
{
    [Required(ErrorMessage = "Client name is required")]
    [MinLength(2)]
    [MaxLength(150)]
    public string ClientName { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? Role { get; set; }

    [Required(ErrorMessage = "Company/Brand is required")]
    [MinLength(2)]
    [MaxLength(150)]
    public string Company { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? ServiceCategory { get; set; }

    [Required(ErrorMessage = "Review quote is required")]
    [MinLength(10)]
    [MaxLength(2000)]
    public string Quote { get; set; } = string.Empty;

    [Range(1, 5)]
    public int Rating { get; set; } = 5;

    public bool Recommendation { get; set; } = true;

    [MaxLength(500)]
    public string? AvatarUrl { get; set; }
}

public class FeedbackResponseDto
{
    public Guid Id { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string Industry { get; set; } = string.Empty;
    public string Quote { get; set; } = string.Empty;
    public int Rating { get; set; } = 5;
    public string? AvatarUrl { get; set; }
    public string? VideoUrl { get; set; }
    public bool Featured { get; set; }
    public string ServiceCategory { get; set; } = string.Empty;
    public bool Recommendation { get; set; }
    public DateTime CreatedAt { get; set; }
}
