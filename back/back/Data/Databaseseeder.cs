using back.API.Data;
using back.Models;
using Microsoft.AspNetCore.Identity;

namespace back.API.Data;

public static class DatabaseSeeder
{
    public static async Task SeedAsync(
        AppDbContext context,
        UserManager<AppUser> userManager,
        RoleManager<IdentityRole> roleManager)
    {
        // ─── Roles ────────────────────────────────────────────────────────────
        string[] roles = ["Admin", "User"];
        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
                await roleManager.CreateAsync(new IdentityRole(role));
        }

        // ─── Admin User ───────────────────────────────────────────────────────
        if (await userManager.FindByEmailAsync("admin@coffeestore.com") == null)
        {
            var admin = new AppUser
            {
                UserName = "admin@coffeestore.com",
                Email = "admin@coffeestore.com",
                FirstName = "Coffee",
                LastName = "Admin",
                EmailConfirmed = true
            };
            var result = await userManager.CreateAsync(admin, "Admin@123456");
            if (result.Succeeded)
                await userManager.AddToRoleAsync(admin, "Admin");
        }

        // ─── Demo User ────────────────────────────────────────────────────────
        if (await userManager.FindByEmailAsync("user@coffeestore.com") == null)
        {
            var user = new AppUser
            {
                UserName = "user@coffeestore.com",
                Email = "user@coffeestore.com",
                FirstName = "Ahmed",
                LastName = "Hassan",
                EmailConfirmed = true
            };
            var result = await userManager.CreateAsync(user, "User@123456");
            if (result.Succeeded)
                await userManager.AddToRoleAsync(user, "User");
        }

        // ─── Categories ───────────────────────────────────────────────────────
        if (!context.Categories.Any())
        {
            var categories = new List<Category>
            {
                new() { Name = "Coffee Beans", Slug = "coffee-beans", Description = "Premium whole & ground coffee beans from around the world", Icon = "🫘", ImageUrl = "/images/categories/beans.jpg" },
                new() { Name = "Espresso", Slug = "espresso", Description = "Intense espresso blends for your daily shot", Icon = "☕", ImageUrl = "/images/categories/espresso.jpg" },
                new() { Name = "Turkish Coffee", Slug = "turkish-coffee", Description = "Authentic finely-ground Turkish coffee", Icon = "🪔", ImageUrl = "/images/categories/turkish.jpg" },
                new() { Name = "Black Coffee", Slug = "black-coffee", Description = "Pure black coffee varieties", Icon = "🖤", ImageUrl = "/images/categories/black.jpg" },
                new() { Name = "Specialty Coffee", Slug = "specialty-coffee", Description = "Single-origin & artisanal specialty roasts", Icon = "⭐", ImageUrl = "/images/categories/specialty.jpg" },
                new() { Name = "Coffee Machines", Slug = "coffee-machines", Description = "Professional & home espresso machines", Icon = "⚙️", ImageUrl = "/images/categories/machines.jpg" },
                new() { Name = "Brewing Tools", Slug = "brewing-tools", Description = "Pour-over, French press, AeroPress & more", Icon = "🧰", ImageUrl = "/images/categories/tools.jpg" },
                new() { Name = "Accessories", Slug = "accessories", Description = "Grinders, scales, tampers & accessories", Icon = "🔧", ImageUrl = "/images/categories/accessories.jpg" },
            };

            context.Categories.AddRange(categories);
            await context.SaveChangesAsync();

            var beansCat = categories[0].Id;
            var espressoCat = categories[1].Id;
            var turkishCat = categories[2].Id;
            var blackCat = categories[3].Id;
            var specialtyCat = categories[4].Id;
            var machinesCat = categories[5].Id;
            var toolsCat = categories[6].Id;
            var accessoriesCat = categories[7].Id;

            var products = new List<Product>
            {
                // Coffee Beans
                new() { Name = "Ethiopian Yirgacheffe", Slug = "ethiopian-yirgacheffe", CategoryId = beansCat, Price = 24.99m, Description = "Bright and fruity with notes of blueberry, jasmine, and citrus. A classic Ethiopian natural process coffee.", ShortDescription = "Fruity Ethiopian natural process", RoastLevel = "Light", Origin = "Ethiopia", FlavorNotes = "Blueberry, Jasmine, Citrus", Weight = "250g", Stock = 50, IsFeatured = true, Rating = 4.8, ReviewCount = 124, ImageUrl = "/images/products/ethiopian.jpg" },
                new() { Name = "Colombian Supremo", Slug = "colombian-supremo", CategoryId = beansCat, Price = 19.99m, Description = "Rich and smooth with caramel sweetness and nutty undertones. Perfect for everyday brewing.", ShortDescription = "Smooth everyday Colombian", RoastLevel = "Medium", Origin = "Colombia", FlavorNotes = "Caramel, Hazelnut, Dark Chocolate", Weight = "500g", Stock = 80, IsFeatured = true, Rating = 4.6, ReviewCount = 89, ImageUrl = "/images/products/colombian.jpg" },
                new() { Name = "Sumatra Mandheling", Slug = "sumatra-mandheling", CategoryId = beansCat, Price = 22.99m, Description = "Full-bodied and earthy with low acidity. Deep, complex flavors with a syrupy mouthfeel.", ShortDescription = "Full-bodied Indonesian dark roast", RoastLevel = "Dark", Origin = "Indonesia", FlavorNotes = "Dark Chocolate, Tobacco, Cedar", Weight = "250g", Stock = 40, IsFeatured = false, Rating = 4.5, ReviewCount = 67, ImageUrl = "/images/products/sumatra.jpg" },

                // Espresso
                new() { Name = "Classic Espresso Blend", Slug = "classic-espresso-blend", CategoryId = espressoCat, Price = 21.99m, Description = "A well-balanced espresso blend with chocolate sweetness and berry acidity. Creates perfect crema.", ShortDescription = "Balanced everyday espresso", RoastLevel = "Espresso", Origin = "Brazil/Ethiopia Blend", FlavorNotes = "Dark Chocolate, Red Berry, Honey", Weight = "500g", Stock = 100, IsFeatured = true, Rating = 4.7, ReviewCount = 201, ImageUrl = "/images/products/espresso-blend.jpg" },
                new() { Name = "Dark Ristretto Blend", Slug = "dark-ristretto-blend", CategoryId = espressoCat, Price = 25.99m, Description = "Intense, concentrated blend designed for ristretto. Bold flavors with long, sweet finish.", ShortDescription = "Intense ristretto blend", RoastLevel = "Dark", Origin = "Brazil/Guatemala", FlavorNotes = "Molasses, Dark Caramel, Walnut", Weight = "250g", Stock = 35, IsFeatured = false, Rating = 4.4, ReviewCount = 45, ImageUrl = "/images/products/ristretto.jpg" },
                new() { Name = "Barista Signature Espresso", Slug = "barista-signature-espresso", CategoryId = espressoCat, Price = 32.99m, SalePrice = 27.99m, Description = "Our premium house blend used by award-winning baristas. Complex, multi-dimensional flavors.", ShortDescription = "Award-winning premium blend", RoastLevel = "Espresso", Origin = "Ethiopia/Colombia/Guatemala", FlavorNotes = "Raspberry, Dark Chocolate, Brown Sugar", Weight = "250g", Stock = 25, IsFeatured = true, Rating = 4.9, ReviewCount = 312, ImageUrl = "/images/products/barista-espresso.jpg" },

                // Turkish Coffee
                new() { Name = "Grand Bazaar Turkish Blend", Slug = "grand-bazaar-turkish", CategoryId = turkishCat, Price = 14.99m, Description = "Authentic Ottoman-style finely ground coffee. Rich, aromatic with hints of cardamom. A centuries-old tradition.", ShortDescription = "Traditional Ottoman-style blend", RoastLevel = "Dark", Origin = "Turkey/Yemen", FlavorNotes = "Cardamom, Dark Roast, Spice", Weight = "250g", Stock = 70, IsFeatured = true, Rating = 4.7, ReviewCount = 156, ImageUrl = "/images/products/turkish-blend.jpg" },
                new() { Name = "Mastic Turkish Coffee", Slug = "mastic-turkish-coffee", CategoryId = turkishCat, Price = 16.99m, Description = "Unique Turkish coffee infused with Chios mastic resin. Rare and aromatic, a Greek-Turkish tradition.", ShortDescription = "Mastic-infused Turkish blend", RoastLevel = "Dark", Origin = "Turkey", FlavorNotes = "Mastic, Woody, Rich", Weight = "200g", Stock = 30, IsFeatured = false, Rating = 4.6, ReviewCount = 43, ImageUrl = "/images/products/mastic-turkish.jpg" },
                new() { Name = "Cardamom Turkish Coffee", Slug = "cardamom-turkish-coffee", CategoryId = turkishCat, Price = 15.99m, Description = "Classic Arabic-influenced Turkish coffee generously blended with fresh cardamom for an authentic Middle Eastern experience.", ShortDescription = "Cardamom-spiced Turkish blend", RoastLevel = "Dark", Origin = "Turkey/Saudi Arabia", FlavorNotes = "Cardamom, Rose Water, Spice", Weight = "250g", Stock = 55, IsFeatured = true, Rating = 4.8, ReviewCount = 98, ImageUrl = "/images/products/cardamom-turkish.jpg" },

                // Black Coffee
                new() { Name = "Black Filter Reserve", Slug = "black-filter-reserve", CategoryId = blackCat, Price = 18.99m, Description = "Clean, pure black coffee designed for filter brewing. Showcases terroir without distraction.", ShortDescription = "Pure filter-roast reserve", RoastLevel = "Medium", Origin = "Kenya", FlavorNotes = "Blackcurrant, Tomato, Brightness", Weight = "250g", Stock = 45, IsFeatured = false, Rating = 4.5, ReviewCount = 78, ImageUrl = "/images/products/black-filter.jpg" },
                new() { Name = "Cold Brew Black", Slug = "cold-brew-black", CategoryId = blackCat, Price = 20.99m, Description = "Specially selected and coarsely ground for cold brew. Produces smooth, chocolatey, low-acid black coffee.", ShortDescription = "Cold brew optimized blend", RoastLevel = "Medium-Dark", Origin = "Brazil/Honduras", FlavorNotes = "Chocolate, Brown Sugar, Smooth", Weight = "500g", Stock = 60, IsFeatured = true, Rating = 4.6, ReviewCount = 89, ImageUrl = "/images/products/cold-brew.jpg" },

                // Specialty
                new() { Name = "Jamaica Blue Mountain", Slug = "jamaica-blue-mountain", CategoryId = specialtyCat, Price = 89.99m, SalePrice = 74.99m, Description = "The rarest and most prized coffee in the world. Mild, sweet, and perfectly balanced with no bitterness.", ShortDescription = "World's most prized coffee", RoastLevel = "Light-Medium", Origin = "Jamaica", FlavorNotes = "Sweet, Mild, Creamy, No Bitterness", Weight = "113g", Stock = 15, IsFeatured = true, Rating = 4.9, ReviewCount = 52, ImageUrl = "/images/products/jamaica-blue.jpg" },
                new() { Name = "Panama Geisha", Slug = "panama-geisha", CategoryId = specialtyCat, Price = 65.99m, Description = "The legendary Geisha variety from Panama. Floral, tea-like, and extraordinarily complex.", ShortDescription = "Legendary Geisha variety", RoastLevel = "Light", Origin = "Panama", FlavorNotes = "Jasmine, Earl Grey, Bergamot, Peach", Weight = "100g", Stock = 20, IsFeatured = true, Rating = 5.0, ReviewCount = 37, ImageUrl = "/images/products/panama-geisha.jpg" },

                // Machines
                new() { Name = "Barista Pro Espresso Machine", Slug = "barista-pro-espresso-machine", CategoryId = machinesCat, Price = 599.99m, SalePrice = 499.99m, Description = "Semi-automatic espresso machine with PID temperature control, steam wand, and 15-bar pump. Perfect for home baristas.", ShortDescription = "Semi-auto with PID control", Weight = "8.5kg", Stock = 12, IsFeatured = true, Rating = 4.7, ReviewCount = 145, ImageUrl = "/images/products/espresso-machine.jpg" },
                new() { Name = "Moka Pot 6-Cup", Slug = "moka-pot-6-cup", CategoryId = machinesCat, Price = 34.99m, Description = "Classic Italian stovetop moka pot. Makes rich, strong coffee similar to espresso. Works on all stovetops.", ShortDescription = "Classic Italian stovetop brewer", Stock = 60, IsFeatured = false, Rating = 4.6, ReviewCount = 203, ImageUrl = "/images/products/moka-pot.jpg" },
                new() { Name = "Turkish Cezve (Ibrik)", Slug = "turkish-cezve-ibrik", CategoryId = machinesCat, Price = 24.99m, Description = "Hand-hammered copper cezve for authentic Turkish coffee. Traditional craftsmanship meets everyday use.", ShortDescription = "Handcrafted copper cezve", Stock = 40, IsFeatured = true, Rating = 4.8, ReviewCount = 87, ImageUrl = "/images/products/cezve.jpg" },

                // Tools
                new() { Name = "Hario V60 Pour-Over Set", Slug = "hario-v60-pour-over", CategoryId = toolsCat, Price = 45.99m, Description = "Complete V60 pour-over kit with dripper, server, filters, and measuring spoon. The gold standard in pour-over.", ShortDescription = "Complete pour-over kit", Stock = 35, IsFeatured = true, Rating = 4.8, ReviewCount = 178, ImageUrl = "/images/products/v60.jpg" },
                new() { Name = "AeroPress Complete Kit", Slug = "aeropress-complete-kit", CategoryId = toolsCat, Price = 39.99m, Description = "The versatile AeroPress brewer with micro-filters. Makes espresso-style, American, and cold-brew coffee.", ShortDescription = "Versatile one-press brewer", Stock = 45, IsFeatured = false, Rating = 4.9, ReviewCount = 290, ImageUrl = "/images/products/aeropress.jpg" },
                new() { Name = "French Press 1L", Slug = "french-press-1l", CategoryId = toolsCat, Price = 32.99m, Description = "Double-walled stainless steel French press. Keeps coffee hot for hours. Dishwasher safe.", ShortDescription = "Double-wall stainless steel", Stock = 50, IsFeatured = false, Rating = 4.5, ReviewCount = 134, ImageUrl = "/images/products/french-press.jpg" },

                // Accessories
                new() { Name = "Burr Coffee Grinder", Slug = "burr-coffee-grinder", CategoryId = accessoriesCat, Price = 149.99m, SalePrice = 129.99m, Description = "40mm flat burr grinder with 30 grind settings. From fine Turkish to coarse French press. Consistent grind every time.", ShortDescription = "40-setting flat burr grinder", Stock = 20, IsFeatured = true, Rating = 4.7, ReviewCount = 167, ImageUrl = "/images/products/burr-grinder.jpg" },
                new() { Name = "Digital Coffee Scale", Slug = "digital-coffee-scale", CategoryId = accessoriesCat, Price = 49.99m, Description = "0.1g precision scale with built-in timer. USB-C rechargeable. Essential for precise pour-over brewing.", ShortDescription = "0.1g precision with timer", Stock = 55, IsFeatured = true, Rating = 4.8, ReviewCount = 211, ImageUrl = "/images/products/coffee-scale.jpg" },
                new() { Name = "Espresso Tamper Set", Slug = "espresso-tamper-set", CategoryId = accessoriesCat, Price = 29.99m, Description = "Stainless steel calibrated tamper with distribution tool and tamping mat. 58.5mm diameter fits most portafilters.", ShortDescription = "Calibrated tamper + distributor", Stock = 40, IsFeatured = false, Rating = 4.6, ReviewCount = 89, ImageUrl = "/images/products/tamper-set.jpg" },
            };

            context.Products.AddRange(products);
            await context.SaveChangesAsync();
        }
    }
}