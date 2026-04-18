using back.Dtos;
using back.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace back.Controllers
{
    [ApiController]
    [Route("api/cart")]
    [Authorize]
    public class CartController(ICartService cartService) : ControllerBase
    {
        private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        [HttpGet]
        public async Task<ActionResult<ApiResponse<CartDto>>> GetCart()
        {
            var result = await cartService.GetCartAsync(UserId);
            return Ok(new ApiResponse<CartDto>(true, "Cart retrieved", result));
        }

        [HttpPost("items")]
        public async Task<ActionResult<ApiResponse<CartDto>>> AddItem([FromBody] AddToCartDto dto)
        {
            var result = await cartService.AddItemAsync(UserId, dto);
            return Ok(new ApiResponse<CartDto>(true, "Item added to cart", result));
        }

        [HttpPut("items/{itemId:int}")]
        public async Task<ActionResult<ApiResponse<CartDto>>> UpdateItem(int itemId, [FromBody] UpdateCartItemDto dto)
        {
            var result = await cartService.UpdateItemAsync(UserId, itemId, dto);
            return Ok(new ApiResponse<CartDto>(true, "Cart item updated", result));
        }

        [HttpDelete("items/{itemId:int}")]
        public async Task<ActionResult<ApiResponse<CartDto>>> RemoveItem(int itemId)
        {
            var result = await cartService.RemoveItemAsync(UserId, itemId);
            return Ok(new ApiResponse<CartDto>(true, "Item removed from cart", result));
        }

        [HttpDelete]
        public async Task<ActionResult<ApiResponse<object>>> ClearCart()
        {
            await cartService.ClearCartAsync(UserId);
            return Ok(new ApiResponse<object>(true, "Cart cleared"));
        }
    }
}
