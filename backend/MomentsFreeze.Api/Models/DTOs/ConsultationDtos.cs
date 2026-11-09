using System.ComponentModel.DataAnnotations;

namespace MomentsFreeze.Api.Models.DTOs;

public class ConsultationRequestDto
{
    [Required(ErrorMessage = "Full name is required")]
    [MinLength(2, ErrorMessage = "Name must be at least 2 characters")]
    [MaxLength(150)]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email address is required")]
    [EmailAddress(ErrorMessage = "Valid email is required")]
    [MaxLength(200)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Phone number is required")]
    [MaxLength(50)]
    public string Phone { get; set; } = string.Empty;

    [Required(ErrorMessage = "Service interested is required")]
    [MaxLength(100)]
    public string ServiceInterested { get; set; } = string.Empty;

    [Required(ErrorMessage = "Project message/brief is required")]
    [MinLength(10, ErrorMessage = "Message must be at least 10 characters")]
    [MaxLength(4000)]
    public string Message { get; set; } = string.Empty;
}

public class ConsultationResponseDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string ServiceInterested { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Status { get; set; } = "New";
    public string? AdminNotes { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}

public class UpdateLeadStatusDto
{
    [Required]
    [MaxLength(30)]
    public string Status { get; set; } = "New"; // New, InProgress, Contacted, Closed

    [MaxLength(2000)]
    public string? AdminNotes { get; set; }
}
