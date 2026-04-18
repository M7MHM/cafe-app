using back.Dtos;
using back.Models;
using back.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace back.Controllers
{
    [ApiController]
    [Route("api/orders")]
    [Authorize]
    public class OrdersController(IOrderService orderService) : ControllerBase
    {
        private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        [HttpGet]
        public async Task<ActionResult<ApiResponse<PagedResult<OrderSummaryDto>>>> GetMyOrders(
            [FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            var result = await orderService.GetUserOrdersAsync(UserId, page, pageSize);
            return Ok(new ApiResponse<PagedResult<OrderSummaryDto>>(true, "Orders retrieved", result));
        }

        [HttpGet("{orderId:int}")]
        public async Task<ActionResult<ApiResponse<OrderDto>>> GetOrder(int orderId)
        {
            var result = await orderService.GetOrderByIdAsync(UserId, orderId);
            return Ok(new ApiResponse<OrderDto>(true, "Order retrieved", result));
        }

        [HttpPost("checkout")]
        public async Task<ActionResult<ApiResponse<OrderDto>>> Checkout([FromBody] CreateOrderDto dto)
        {
            var result = await orderService.CreateFromCartAsync(UserId, dto);
            return CreatedAtAction(nameof(GetOrder), new { orderId = result.Id },
                new ApiResponse<OrderDto>(true, "Order placed successfully", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpPatch("{orderId:int}/status")]
        public async Task<ActionResult<ApiResponse<OrderDto>>> UpdateStatus(
            int orderId, [FromBody] OrderStatus status)
        {
            var result = await orderService.UpdateStatusAsync(orderId, status);
            return Ok(new ApiResponse<OrderDto>(true, "Order status updated", result));
        }
    }

}
