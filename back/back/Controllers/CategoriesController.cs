using back.Dtos;
using back.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace back.Controllers
{
    [ApiController]
    [Route("api/categories")]
    public class CategoriesController(ICategoryService categoryService) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<CategoryDto>>>> GetAll()
        {
            var result = await categoryService.GetAllAsync();
            return Ok(new ApiResponse<List<CategoryDto>>(true, "Categories retrieved", result));
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<ApiResponse<CategoryDto>>> GetById(int id)
        {
            var result = await categoryService.GetByIdAsync(id);
            return Ok(new ApiResponse<CategoryDto>(true, "Category retrieved", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<ApiResponse<CategoryDto>>> Create([FromBody] CreateCategoryDto dto)
        {
            var result = await categoryService.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id },
                new ApiResponse<CategoryDto>(true, "Category created", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id:int}")]
        public async Task<ActionResult<ApiResponse<CategoryDto>>> Update(int id, [FromBody] UpdateCategoryDto dto)
        {
            var result = await categoryService.UpdateAsync(id, dto);
            return Ok(new ApiResponse<CategoryDto>(true, "Category updated", result));
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id:int}")]
        public async Task<ActionResult<ApiResponse<object>>> Delete(int id)
        {
            await categoryService.DeleteAsync(id);
            return Ok(new ApiResponse<object>(true, "Category deleted"));
        }
    }

}
