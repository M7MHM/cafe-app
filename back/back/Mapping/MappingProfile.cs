using AutoMapper;
using back.Dtos;
using back.Models;

namespace back.API.Mappings;
public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<AppUser, UserDto>()
        .ForMember(d => d.Roles, o => o.Ignore());

        // ───── CATEGORY ─────
        CreateMap<Category, CategoryDto>()
            .ForMember(d => d.ProductCount,
                o => o.MapFrom(s => s.Products.Count(p => p.IsActive)));

        CreateMap<CreateCategoryDto, Category>()
            .ForMember(d => d.Slug,
                o => o.MapFrom(s => GenerateSlug(s.Name)));

        CreateMap<UpdateCategoryDto, Category>()
            .ForMember(d => d.Slug,
                o => o.MapFrom(s => GenerateSlug(s.Name)));

        // ───── PRODUCT ─────
        CreateMap<Product, ProductDto>()
            .ForMember(d => d.Rating,
                o => o.MapFrom(s => s.Rating ?? 0));

        CreateMap<Product, ProductListDto>()
            .ForMember(d => d.CategoryName,
                o => o.MapFrom(s => s.Category.Name));

        CreateMap<CreateProductDto, Product>()
            .ForMember(d => d.Slug,
                o => o.MapFrom(s => GenerateSlug(s.Name)))
            .ForMember(d => d.Images,
                o => o.MapFrom(s => s.Images ?? new List<string>()));

        CreateMap<UpdateProductDto, Product>()
            .ForMember(d => d.Slug,
                o => o.MapFrom(s => GenerateSlug(s.Name)))
            .ForMember(d => d.UpdatedAt,
                o => o.MapFrom(_ => DateTime.UtcNow));

        // ───── CART ─────
        CreateMap<Cart, CartDto>()
            .ForMember(d => d.SubTotal,
                o => o.MapFrom(s =>
                    s.Items.Sum(i => (i.Product.SalePrice ?? i.Product.Price) * i.Quantity)))
            .ForMember(d => d.TotalItems,
                o => o.MapFrom(s => s.Items.Sum(i => i.Quantity)));

        CreateMap<CartItem, CartItemDto>()
            .ForMember(d => d.ProductName,
                o => o.MapFrom(s => s.Product.Name))
            .ForMember(d => d.ProductImage,
                o => o.MapFrom(s => s.Product.ImageUrl))
            .ForMember(d => d.UnitPrice,
                o => o.MapFrom(s => s.Product.Price))
            .ForMember(d => d.SalePrice,
                o => o.MapFrom(s => s.Product.SalePrice))
            .ForMember(d => d.LineTotal,
                o => o.MapFrom(s =>
                    (s.Product.SalePrice ?? s.Product.Price) * s.Quantity))
            .ForMember(d => d.AvailableStock,
                o => o.MapFrom(s => s.Product.Stock));

        // ───── ORDER ─────
        CreateMap<Order, OrderDto>();
        CreateMap<Order, OrderSummaryDto>()
            .ForMember(d => d.ItemCount,
                o => o.MapFrom(s => s.Items.Sum(i => i.Quantity)));

        CreateMap<OrderItem, OrderItemDto>();

        // ───── REVIEW ─────
        CreateMap<Review, ReviewDto>()
            .ForMember(d => d.UserName,
                o => o.MapFrom(s => $"{s.User.FirstName} {s.User.LastName}"))
            .ForMember(d => d.UserAvatar,
                o => o.MapFrom(s => s.User.Avatar));

        CreateMap<CreateReviewDto, Review>();
    }

    private static string GenerateSlug(string name) =>
        name.ToLower()
            .Replace(" ", "-")
            .Replace("'", "")
            .Replace("\"", "")
            .Trim('-');
}