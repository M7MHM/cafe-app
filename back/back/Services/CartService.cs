using AutoMapper;
using back.Dtos;
using back.Models;
using back.API.Data;
using Microsoft.EntityFrameworkCore;

namespace back.Services
{

    public class CartService(AppDbContext db, IMapper mapper) : ICartService
    {
        private async Task<Cart> GetOrCreateCartAsync(string userId)
        {
            var cart = await db.Carts
                .Include(c => c.Items).ThenInclude(i => i.Product)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (cart != null) return cart;

            cart = new Cart { UserId = userId };
            db.Carts.Add(cart);
            await db.SaveChangesAsync();
            return cart;
        }

        public async Task<CartDto> GetCartAsync(string userId)
        {
            var cart = await GetOrCreateCartAsync(userId);
            return mapper.Map<CartDto>(cart);
        }

        public async Task<CartDto> AddItemAsync(string userId, AddToCartDto dto)
        {
            var product = await db.Products.FindAsync(dto.ProductId)
                ?? throw new KeyNotFoundException("Product not found.");

            if (product.Stock < dto.Quantity)
                throw new InvalidOperationException("Insufficient stock.");

            var cart = await GetOrCreateCartAsync(userId);

            var existing = cart.Items.FirstOrDefault(i => i.ProductId == dto.ProductId);
            if (existing != null)
                existing.Quantity = Math.Min(existing.Quantity + dto.Quantity, product.Stock);
            else
                cart.Items.Add(new CartItem { CartId = cart.Id, ProductId = dto.ProductId, Quantity = dto.Quantity });

            cart.UpdatedAt = DateTime.UtcNow;
            await db.SaveChangesAsync();

            return await GetCartAsync(userId);
        }

        public async Task<CartDto> UpdateItemAsync(string userId, int itemId, UpdateCartItemDto dto)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var item = cart.Items.FirstOrDefault(i => i.Id == itemId)
                ?? throw new KeyNotFoundException("Cart item not found.");

            item.Quantity = dto.Quantity;
            await db.SaveChangesAsync();
            return await GetCartAsync(userId);
        }

        public async Task<CartDto> RemoveItemAsync(string userId, int itemId)
        {
            var cart = await GetOrCreateCartAsync(userId);
            var item = cart.Items.FirstOrDefault(i => i.Id == itemId)
                ?? throw new KeyNotFoundException("Cart item not found.");

            db.CartItems.Remove(item);
            await db.SaveChangesAsync();
            return await GetCartAsync(userId);
        }

        public async Task ClearCartAsync(string userId)
        {
            var cart = await GetOrCreateCartAsync(userId);
            db.CartItems.RemoveRange(cart.Items);
            await db.SaveChangesAsync();
        }
    }

}
