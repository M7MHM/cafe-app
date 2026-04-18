using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record UpdateProductDto(
        [Required, StringLength(200)] string Name,
        [Required] string Description,
        string? ShortDescription,
        [Required, Range(0.01, 99999)] decimal Price,
        decimal? SalePrice,
        string? ImageUrl,
        List<string>? Images,
        [Required, Range(0, 9999)] int Stock,
        bool IsFeatured,
        bool IsActive,
        string? Origin,
        string? RoastLevel,
        string? FlavorNotes,
        string? Weight,
        [Required] int CategoryId
    );
}
