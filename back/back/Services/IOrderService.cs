using back.Dtos;
using back.Models;

namespace back.Services
{
    public interface IOrderService
    {
        Task<PagedResult<OrderSummaryDto>> GetUserOrdersAsync(string userId, int page, int pageSize);
        Task<OrderDto> GetOrderByIdAsync (string userId, int orderId);
        Task<OrderDto> CreateFromCartAsync(string userId, CreateOrderDto dto);
        Task<OrderDto> UpdateStatusAsync(int orderId, OrderStatus status);
    }
}
