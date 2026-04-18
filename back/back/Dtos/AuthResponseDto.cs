namespace back.Dtos
{
    public record AuthResponseDto(
        string Token,
        string RefreshToken,
        DateTime ExpiresAt,
        UserDto User
    );
}
