using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record CreateReviewDto(
        [Required, Range(1, 5)] int Rating,
        [StringLength(100)] string? Title,
        [StringLength(1000)] string? Comment
    );
}
