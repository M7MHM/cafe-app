using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record RegisterDto(
        [Required, StringLength(50)] string FirstName,
        [Required, StringLength(50)] string LastName,
        [Required, EmailAddress] string Email,
        [Required, MinLength(6)] string Password,
        [Required] string ConfirmPassword
    );
}
