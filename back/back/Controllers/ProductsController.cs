using back.Dtos;
using back.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace back.Controllers
{
    [ApiController]
    [Route("api/products")]
    public class ProductsController(IProductService productService) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<ApiResponse<PagedResult<ProductListDto>>>> GetAll([FromQuery] ProductQueryDto query)
        {
            var result = await productService.GetPagedAsync(query);
            return Ok(new ApiResponse<PagedResult<ProductListDto>>(true, "Products retrieved", result));
        }

        [HttpGet("featured")]
        public async Task<ActionResult<ApiResponse<List<ProductListDto>>>> GetFeatured([FromQuery] int count = 8)
        {
            var result = await productService.GetFeaturedAsync(count);
            return Ok(new ApiResponse<List<ProductListDto>>(true, "Featured products retrieved", result));
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<ApiResponse<ProductDto>>> GetById(int id)
        {
            var result = await productService.GetByIdAsync(id);
            return Ok(new ApiResponse<ProductDto>(true, "Product retrieved", result));
        }

        [HttpGet("slug/{slug}")]
        public async Task<ActionResult<ApiResponse<ProductDto>>> GetBySlug(string slug)
        {
            var result = await productService.GetBySlugAsync(slug);
            return Ok(new ApiResponse<ProductDto>(true, "Product retrieved", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<ApiResponse<ProductDto>>> Create([FromBody] CreateProductDto dto)
        {
            var result = await productService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id },
                new ApiResponse<ProductDto>(true, "Product created", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id:int}")]
        public async Task<ActionResult<ApiResponse<ProductDto>>> Update(int id, [FromBody] UpdateProductDto dto)
        {
            var result = await productService.UpdateAsync(id, dto);
            return Ok(new ApiResponse<ProductDto>(true, "Product updated", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id:int}")]
        public async Task<ActionResult<ApiResponse<object>>> Delete(int id)
        {
            await productService.DeleteAsync(id);
            return Ok(new ApiResponse<object>(true, "Product deleted"));
        }

        // Reviews
        [HttpGet("{productId:int}/reviews")]
        public async Task<ActionResult<ApiResponse<List<ReviewDto>>>> GetReviews(
            int productId, [FromServices] IReviewService reviewService)
        {
            var result = await reviewService.GetProductReviewsAsync(productId);
            return Ok(new ApiResponse<List<ReviewDto>>(true, "Reviews retrieved", result));
        }

        [Authorize]
        [HttpPost("{productId:int}/reviews")]
        public async Task<ActionResult<ApiResponse<ReviewDto>>> CreateReview(
            int productId, [FromBody] CreateReviewDto dto, [FromServices] IReviewService reviewService)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
            var result = await reviewService.CreateAsync(userId, productId, dto);
            return Ok(new ApiResponse<ReviewDto>(true, "Review submitted", result));
        }
    }

}
