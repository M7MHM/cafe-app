using back.Dtos;

namespace back.Services
{
    public interface IReviewService
    {
        Task<List<ReviewDto>> GetProductReviewsAsync(int productId);
        Task<ReviewDto> CreateAsync(string userId, int productId, CreateReviewDto dto);
        Task DeleteAsync(string userId, int reviewId);
    }
}
