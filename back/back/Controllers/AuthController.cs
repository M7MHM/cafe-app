using back.Dtos;
using back.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace back.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController(IAuthService authService) : ControllerBase
    {
        private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        [HttpPost("register")]
        public async Task<ActionResult<ApiResponse<AuthResponseDto>>> Register([FromBody] RegisterDto dto)
        {
            var result = await authService.RegisterAsync(dto);
            return Ok(new ApiResponse<AuthResponseDto>(true, "Registration successful", result));
        }

        [HttpPost("login")]
        public async Task<ActionResult<ApiResponse<AuthResponseDto>>> Login([FromBody] LoginDto dto)
        {
            var result = await authService.LoginAsync(dto);
            return Ok(new ApiResponse<AuthResponseDto>(true, "Login successful", result));
        }

        [Authorize]
        [HttpGet("profile")]
        public async Task<ActionResult<ApiResponse<UserDto>>> GetProfile()
        {
            var result = await authService.GetProfileAsync(UserId);
            return Ok(new ApiResponse<UserDto>(true, "Profile retrieved", result));
        }

        [Authorize]
        [HttpPut("profile")]
        public async Task<ActionResult<ApiResponse<UserDto>>> UpdateProfile([FromBody] UpdateProfileDto dto)
        {
            var result = await authService.UpdateProfileAsync(UserId, dto);
            return Ok(new ApiResponse<UserDto>(true, "Profile updated", result));
        }

        [Authorize]
        [HttpPost("change-password")]
        public async Task<ActionResult<ApiResponse<object>>> ChangePassword([FromBody] ChangePasswordDto dto)
        {
            await authService.ChangePasswordAsync(UserId, dto);
            return Ok(new ApiResponse<object>(true, "Password changed successfully"));
        }
    }

}
