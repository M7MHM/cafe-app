using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record UpdateProfileDto(
       [Required, StringLength(50)] string FirstName,
       [Required, StringLength(50)] string LastName,
       string? Avatar
   );
}
