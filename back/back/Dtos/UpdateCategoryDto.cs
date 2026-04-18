using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record UpdateCategoryDto(
        [Required, StringLength(100)] string Name,
        string? Description,
        string? Icon,
        string? ImageUrl,
        bool IsActive
    );
}
