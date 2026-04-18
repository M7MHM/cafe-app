namespace back.Dtos
{
    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = default!;
        public string Slug { get; set; } = default!;
        public string Description { get; set; } = default!;
        public string? ShortDescription { get; set; }
        public decimal Price { get; set; }
        public decimal? SalePrice { get; set; }
        public string? ImageUrl { get; set; }
        public List<string> Images { get; set; } = new();
        public int Stock { get; set; }
        public bool IsFeatured { get; set; }
        public string? Origin { get; set; }
        public string? RoastLevel { get; set; }
        public string? FlavorNotes { get; set; }
        public double Rating { get; set; }
        public int ReviewCount { get; set; }
        public string? Weight { get; set; }
        public CategoryDto Category { get; set; } = default!;
        public DateTime CreatedAt { get; set; }
    }
}
