using back.Dtos;

namespace back.Services
{
    public interface ICartService
    {
        Task<CartDto> GetCartAsync(string userId);
        Task<CartDto> AddItemAsync(string userId, AddToCartDto dto);
        Task<CartDto> UpdateItemAsync(string userId, int itemId, UpdateCartItemDto dto);
        Task<CartDto> RemoveItemAsync(string userId, int itemId);
        Task ClearCartAsync(string userId);
    }
}
