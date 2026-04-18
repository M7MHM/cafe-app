using back.Models;

namespace back.Dtos
{
    public class OrderDto
    {
        public int Id { get; set; }
        public string OrderNumber { get; set; } = default!;
        public OrderStatus Status { get; set; }
        public decimal SubTotal { get; set; }
        public decimal ShippingCost { get; set; }
        public decimal Total { get; set; }
        public string? Notes { get; set; }
        public string ShippingAddress { get; set; } = default!;
        public string ShippingCity { get; set; } = default!;
        public string ShippingCountry { get; set; } = default!;
        public string ShippingPhone { get; set; } = default!;
        public List<OrderItemDto> Items { get; set; } = new();
        public DateTime CreatedAt { get; set; }
    }
}
