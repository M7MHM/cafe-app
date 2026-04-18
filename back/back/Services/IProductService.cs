using back.Dtos;

namespace back.Services
{
    public interface IProductService
    {
        Task<PagedResult<ProductListDto>> GetPagedAsync(ProductQueryDto query);
        Task<ProductDto> GetByIdAsync(int id);
        Task<ProductDto> GetBySlugAsync(string slug);
        Task<List<ProductListDto>> GetFeaturedAsync(int count = 8);
        Task<ProductDto> CreateAsync(CreateProductDto dto);
        Task<ProductDto> UpdateAsync(int id, UpdateProductDto dto);
        Task DeleteAsync(int id);
    }
}
