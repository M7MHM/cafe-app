using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record AddToCartDto(
        [Required] int ProductId,
        [Required, Range(1, 99)] int Quantity
    );
}
