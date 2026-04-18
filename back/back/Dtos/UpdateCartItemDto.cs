using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record UpdateCartItemDto(
        [Required, Range(1, 99)] int Quantity
    );
}
