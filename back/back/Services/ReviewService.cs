using AutoMapper;
using back.Dtos;
using back.Models;
using back.API.Data;
using Microsoft.EntityFrameworkCore;

namespace back.Services
{

    public class ReviewService(AppDbContext db, IMapper mapper) : IReviewService
    {
        public async Task<List<ReviewDto>> GetProductReviewsAsync(int productId)
        {
            var reviews = await db.Reviews
                .Include(r => r.User)
                .Where(r => r.ProductId == productId)
                .OrderByDescending(r => r.CreatedAt)
                .ToListAsync();
            return mapper.Map<List<ReviewDto>>(reviews);
        }

        public async Task<ReviewDto> CreateAsync(string userId, int productId, CreateReviewDto dto)
        {
            if (await db.Reviews.AnyAsync(r => r.UserId == userId && r.ProductId == productId))
                throw new InvalidOperationException("You have already reviewed this product.");

            var review = mapper.Map<Review>(dto);
            review.UserId = userId;
            review.ProductId = productId;

            db.Reviews.Add(review);

            // Update product rating
            var product = await db.Products.FindAsync(productId);
            if (product != null)
            {
                var allRatings = await db.Reviews
                    .Where(r => r.ProductId == productId)
                    .Select(r => (double)r.Rating)
                    .ToListAsync();
                allRatings.Add(dto.Rating);
                product.Rating = allRatings.Average();
                product.ReviewCount = allRatings.Count;
            }

            await db.SaveChangesAsync();

            var saved = await db.Reviews
                .Include(r => r.User)
                .FirstAsync(r => r.Id == review.Id);

            return mapper.Map<ReviewDto>(saved);
        }

        public async Task DeleteAsync(string userId, int reviewId)
        {
            var review = await db.Reviews.FindAsync(reviewId)
                ?? throw new KeyNotFoundException("Review not found.");

            if (review.UserId != userId)
                throw new UnauthorizedAccessException("Cannot delete another user's review.");

            db.Reviews.Remove(review);

            // Recalculate rating
            var product = await db.Products.FindAsync(review.ProductId);
            if (product != null)
            {
                var allRatings = await db.Reviews
                    .Where(r => r.ProductId == review.ProductId && r.Id != reviewId)
                    .Select(r => (double)r.Rating)
                    .ToListAsync();
                product.Rating = allRatings.Any() ? allRatings.Average() : 0;
                product.ReviewCount = allRatings.Count;
            }

            await db.SaveChangesAsync();
        }
    }

}
