using MomentsFreeze.Api.Models.DTOs;

namespace MomentsFreeze.Api.Services;

public interface IAuthService
{
    Task<LoginResponseDto?> LoginAsync(LoginRequestDto request);
}
