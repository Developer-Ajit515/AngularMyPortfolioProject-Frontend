using Microsoft.EntityFrameworkCore;
using PortfolioAPI.Models;

namespace PortfolioAPI.Data
{
    public class PortfolioDbContext : DbContext
    {
        public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options)
            : base(options)
        {
        }

        public DbSet<AdminUser> AdminUsers { get; set; }

        public DbSet<About> Abouts { get; set; }

        public DbSet<Skill> Skills { get; set; }

        public DbSet<Project> Projects { get; set; }

        public DbSet<Experience> Experiences { get; set; }

        public DbSet<Education> Educations { get; set; }

        public DbSet<Certificate> Certificates { get; set; }

        public DbSet<ContactMessage> ContactMessages { get; set; }

        public DbSet<SocialLink> SocialLinks { get; set; }
    }
}