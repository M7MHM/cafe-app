using AutoMapper;
using back.Dtos;
using back.Models;
using back.API.Data;
using Microsoft.EntityFrameworkCore;

namespace back.Services
{
    public class ProductService(AppDbContext db, IMapper mapper) : IProductService
    {
        private IQueryable<Product> BaseQuery() =>
            db.Products.Include(p => p.Category).Where(p => p.IsActive);

        public async Task<PagedResult<ProductListDto>> GetPagedAsync(ProductQueryDto q)
        {
            var query = BaseQuery();

            if (!string.IsNullOrWhiteSpace(q.Search))
                query = query.Where(p => p.Name.Contains(q.Search) || p.Description.Contains(q.Search));

            if (q.CategoryId.HasValue) query = query.Where(p => p.CategoryId == q.CategoryId.Value);
            if (!string.IsNullOrEmpty(q.RoastLevel)) query = query.Where(p => p.RoastLevel == q.RoastLevel);
            if (q.MinPrice.HasValue) query = query.Where(p => p.Price >= q.MinPrice.Value);
            if (q.MaxPrice.HasValue) query = query.Where(p => p.Price <= q.MaxPrice.Value);
            if (q.IsFeatured.HasValue) query = query.Where(p => p.IsFeatured == q.IsFeatured.Value);

            query = q.SortBy.ToLower() switch
            {
                "price" => q.SortDir == "asc" ? query.OrderBy(p => p.Price) : query.OrderByDescending(p => p.Price),
                "name" => q.SortDir == "asc" ? query.OrderBy(p => p.Name) : query.OrderByDescending(p => p.Name),
                "rating" => query.OrderByDescending(p => p.Rating),
                _ => query.OrderByDescending(p => p.CreatedAt)
            };

            var total = await query.CountAsync();
            var items = await query
                .Skip((q.Page - 1) * q.PageSize)
                .Take(q.PageSize)
                .ToListAsync();

            return new PagedResult<ProductListDto>(
                Items: mapper.Map<List<ProductListDto>>(items),
                TotalCount: total,
                Page: q.Page,
                PageSize: q.PageSize,
                TotalPages: (int)Math.Ceiling(total / (double)q.PageSize)
            );
        }

        public async Task<ProductDto> GetByIdAsync(int id)
        {
            var product = await db.Products
                .Include(p => p.Category)
                .Include(p => p.Reviews).ThenInclude(r => r.User)
                .FirstOrDefaultAsync(p => p.Id == id && p.IsActive)
                ?? throw new KeyNotFoundException($"Product {id} not found.");
            return mapper.Map<ProductDto>(product);
        }

        public async Task<ProductDto> GetBySlugAsync(string slug)
        {
            var product = await db.Products
                .Include(p => p.Category)
                .Include(p => p.Reviews).ThenInclude(r => r.User)
                .FirstOrDefaultAsync(p => p.Slug == slug && p.IsActive)
                ?? throw new KeyNotFoundException($"Product '{slug}' not found.");
            return mapper.Map<ProductDto>(product);
        }

        public async Task<List<ProductListDto>> GetFeaturedAsync(int count = 8)
        {
            var products = await BaseQuery()
                .Where(p => p.IsFeatured)
                .OrderByDescending(p => p.Rating)
                .Take(count)
                .ToListAsync();
            return mapper.Map<List<ProductListDto>>(products);
        }

        public async Task<ProductDto> CreateAsync(CreateProductDto dto)
        {
            var product = mapper.Map<Product>(dto);
            db.Products.Add(product);
            await db.SaveChangesAsync();
            return await GetByIdAsync(product.Id);
        }

        public async Task<ProductDto> UpdateAsync(int id, UpdateProductDto dto)
        {
            var product = await db.Products.FindAsync(id)
                ?? throw new KeyNotFoundException($"Product {id} not found.");
            mapper.Map(dto, product);
            await db.SaveChangesAsync();
            return await GetByIdAsync(id);
        }

        public async Task DeleteAsync(int id)
        {
            var product = await db.Products.FindAsync(id)
                ?? throw new KeyNotFoundException($"Product {id} not found.");
            product.IsActive = false;
            await db.SaveChangesAsync();
        }
    }
}
