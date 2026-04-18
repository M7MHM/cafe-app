using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record CreateCategoryDto(
       [Required, StringLength(100)] string Name,
       string? Description,
       string? Icon,
       string? ImageUrl
   );
}
