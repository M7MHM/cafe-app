using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record LoginDto(
        [Required, EmailAddress] string Email,
        [Required] string Password
    );
}
