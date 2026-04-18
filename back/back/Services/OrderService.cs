using AutoMapper;
using back.Dtos;
using back.Models;
using back.API.Data;
using Microsoft.EntityFrameworkCore;

namespace back.Services
{

    public class OrderService(AppDbContext db, IMapper mapper, ICartService cartService) : IOrderService
    {
        public async Task<PagedResult<OrderSummaryDto>> GetUserOrdersAsync(string userId, int page, int pageSize)
        {
            var query = db.Orders
                .Include(o => o.Items)
                .Where(o => o.UserId == userId)
                .OrderByDescending(o => o.CreatedAt);

            var total = await query.CountAsync();
            var orders = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();

            return new PagedResult<OrderSummaryDto>(
                Items: mapper.Map<List<OrderSummaryDto>>(orders),
                TotalCount: total,
                Page: page,
                PageSize: pageSize,
                TotalPages: (int)Math.Ceiling(total / (double)pageSize)
            );
        }

        public async Task<OrderDto> GetOrderByIdAsync(string userId, int orderId)
        {
            var order = await db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId && o.UserId == userId)
                ?? throw new KeyNotFoundException("Order not found.");
            return mapper.Map<OrderDto>(order);
        }

        public async Task<OrderDto> CreateFromCartAsync(string userId, CreateOrderDto dto)
        {
            var cart = await db.Carts
                .Include(c => c.Items).ThenInclude(i => i.Product)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (cart == null || !cart.Items.Any())
                throw new InvalidOperationException("Cart is empty.");

            var subtotal = cart.Items.Sum(i => (i.Product.SalePrice ?? i.Product.Price) * i.Quantity);
            var shipping = subtotal >= 50 ? 0m : 5.99m;

            var order = new Order
            {
                OrderNumber = $"CS-{DateTime.UtcNow:yyyyMMdd}-{Random.Shared.Next(1000, 9999)}",
                UserId = userId,
                SubTotal = subtotal,
                ShippingCost = shipping,
                Total = subtotal + shipping,
                ShippingAddress = dto.ShippingAddress,
                ShippingCity = dto.ShippingCity,
                ShippingCountry = dto.ShippingCountry,
                ShippingPhone = dto.ShippingPhone,
                Notes = dto.Notes,
                Items = cart.Items.Select(i => new OrderItem
                {
                    ProductId = i.ProductId,
                    ProductName = i.Product.Name,
                    ProductImage = i.Product.ImageUrl,
                    Quantity = i.Quantity,
                    UnitPrice = i.Product.SalePrice ?? i.Product.Price,
                    TotalPrice = (i.Product.SalePrice ?? i.Product.Price) * i.Quantity
                }).ToList()
            };

            // Reduce stock
            foreach (var item in cart.Items)
            {
                item.Product.Stock -= item.Quantity;
            }

            db.Orders.Add(order);
            db.CartItems.RemoveRange(cart.Items);
            await db.SaveChangesAsync();

            return mapper.Map<OrderDto>(order);
        }

        public async Task<OrderDto> UpdateStatusAsync(int orderId, OrderStatus status)
        {
            var order = await db.Orders.Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId)
                ?? throw new KeyNotFoundException("Order not found.");
            order.Status = status;
            order.UpdatedAt = DateTime.UtcNow;
            await db.SaveChangesAsync();
            return mapper.Map<OrderDto>(order);
        }
    }

}
