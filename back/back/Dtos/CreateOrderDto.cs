using System.ComponentModel.DataAnnotations;

namespace back.Dtos
{
    public record CreateOrderDto(
        [Required] string ShippingAddress,
        [Required] string ShippingCity,
        [Required] string ShippingCountry,
        [Required, Phone] string ShippingPhone,
        string? Notes
    );
}
