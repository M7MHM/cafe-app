namespace back.Dtos
{
    public record ProductQueryDto
    {
        public string? Search { get; init; }
        public int? CategoryId { get; init; }
        public string? RoastLevel { get; init; }
        public decimal? MinPrice { get; init; }
        public decimal? MaxPrice { get; init; }
        public bool? IsFeatured { get; init; }
        public string SortBy { get; init; } = "createdAt";
        public string SortDir { get; init; } = "desc";
        public int Page { get; init; } = 1;
        public int PageSize { get; init; } = 12;
    }
}
