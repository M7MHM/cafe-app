using AutoMapper;
using back.Dtos;
using back.Models;
using back.Services;
using Microsoft.AspNetCore.Identity;

public class AuthService(
    UserManager<AppUser> userManager,
    ITokenService tokenService,
    IMapper mapper) : IAuthService
{
    public async Task<AuthResponseDto> RegisterAsync(RegisterDto dto)
    {
        var existing = await userManager.FindByEmailAsync(dto.Email);
        if (existing != null)
            throw new InvalidOperationException("Email already registered.");

        var user = new AppUser
        {
            UserName = dto.Email,
            Email = dto.Email,
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            EmailConfirmed = true
        };

        var result = await userManager.CreateAsync(user, dto.Password);
        if (!result.Succeeded)
            throw new InvalidOperationException(string.Join(", ", result.Errors.Select(e => e.Description)));

        await userManager.AddToRoleAsync(user, "User");

        var roles = await userManager.GetRolesAsync(user);

        var userDto = mapper.Map<UserDto>(user);
        userDto.Roles = roles;

        var token = tokenService.GenerateAccessToken(user, roles);

        return new AuthResponseDto(
            Token: token,
            RefreshToken: tokenService.GenerateRefreshToken(),
            ExpiresAt: DateTime.UtcNow.AddHours(24),
            User: userDto
        );
    }

    public async Task<AuthResponseDto> LoginAsync(LoginDto dto)
    {
        var user = await userManager.FindByEmailAsync(dto.Email)
            ?? throw new UnauthorizedAccessException("Invalid credentials.");

        if (!await userManager.CheckPasswordAsync(user, dto.Password))
            throw new UnauthorizedAccessException("Invalid credentials.");

        if (!user.IsActive)
            throw new UnauthorizedAccessException("Account is deactivated.");

        var roles = await userManager.GetRolesAsync(user);

        var userDto = mapper.Map<UserDto>(user);
        userDto.Roles = roles;

        var token = tokenService.GenerateAccessToken(user, roles);

        return new AuthResponseDto(
            Token: token,
            RefreshToken: tokenService.GenerateRefreshToken(),
            ExpiresAt: DateTime.UtcNow.AddHours(24),
            User: userDto
        );
    }

    public async Task<UserDto> GetProfileAsync(string userId)
    {
        var user = await userManager.FindByIdAsync(userId)
            ?? throw new KeyNotFoundException("User not found.");

        var roles = await userManager.GetRolesAsync(user);

        var dto = mapper.Map<UserDto>(user);
        dto.Roles = roles;

        return dto;
    }

    public async Task<UserDto> UpdateProfileAsync(string userId, UpdateProfileDto dto)
    {
        var user = await userManager.FindByIdAsync(userId)
            ?? throw new KeyNotFoundException("User not found.");

        user.FirstName = dto.FirstName;
        user.LastName = dto.LastName;
        user.Avatar = dto.Avatar;

        await userManager.UpdateAsync(user);

        var roles = await userManager.GetRolesAsync(user);

        var result = mapper.Map<UserDto>(user);
        result.Roles = roles;

        return result;
    }

    public async Task ChangePasswordAsync(string userId, ChangePasswordDto dto)
    {
        var user = await userManager.FindByIdAsync(userId)
            ?? throw new KeyNotFoundException("User not found.");

        var result = await userManager.ChangePasswordAsync(
            user,
            dto.CurrentPassword,
            dto.NewPassword);

        if (!result.Succeeded)
            throw new InvalidOperationException(
                string.Join(", ", result.Errors.Select(e => e.Description)));
    }
}