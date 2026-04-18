using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record ChangePasswordDto(
        [Required] string CurrentPassword,
        [Required, MinLength(6)] string NewPassword,
        [Required] string ConfirmNewPassword
    );
}
