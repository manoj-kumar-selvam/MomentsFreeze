using System.ComponentModel.DataAnnotations;

namespace MomentsFreeze.Api.Models.DTOs;

public class LoginRequestDto
{
    [Required(ErrorMessage = "Email or username is required")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Password is required")]
    public string Password { get; set; } = string.Empty;
}

public class LoginResponseDto
{
    public string Token { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Role { get; set; } = "Admin";
    public DateTime ExpiresAt { get; set; }
}
