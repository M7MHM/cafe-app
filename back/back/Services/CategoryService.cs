using AutoMapper;
using back.Dtos;
using back.Models;
using back.API.Data;
using Microsoft.EntityFrameworkCore;

namespace back.Services
{
    public class CategoryService(AppDbContext db, IMapper mapper) : ICategoryService
    {
        public async Task<List<CategoryDto>> GetAllAsync()
        {
            var cats = await db.Categories
                .Include(c => c.Products.Where(p => p.IsActive))
                .Where(c => c.IsActive)
                .OrderBy(c => c.Name)
                .ToListAsync();
            return mapper.Map<List<CategoryDto>>(cats);
        }

        public async Task<CategoryDto> GetByIdAsync(int id)
        {
            var cat = await db.Categories
                .Include(c => c.Products.Where(p => p.IsActive))
                .FirstOrDefaultAsync(c => c.Id == id)
                ?? throw new KeyNotFoundException($"Category {id} not found.");
            return mapper.Map<CategoryDto>(cat);
        }

        public async Task<CategoryDto> CreateAsync(CreateCategoryDto dto)
        {
            var entity = mapper.Map<Category>(dto);
            db.Categories.Add(entity);
            await db.SaveChangesAsync();
            return mapper.Map<CategoryDto>(entity);
        }

        public async Task<CategoryDto> UpdateAsync(int id, UpdateCategoryDto dto)
        {
            var cat = await db.Categories.FindAsync(id)
                ?? throw new KeyNotFoundException($"Category {id} not found.");
            mapper.Map(dto, cat);
            await db.SaveChangesAsync();
            return await GetByIdAsync(id);
        }

        public async Task DeleteAsync(int id)
        {
            var cat = await db.Categories.FindAsync(id)
                ?? throw new KeyNotFoundException($"Category {id} not found.");
            cat.IsActive = false;
            await db.SaveChangesAsync();
        }
    }
}
