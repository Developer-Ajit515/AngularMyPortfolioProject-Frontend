using PortfolioAPI.Data;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Repositories.Implementations
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly PortfolioDbContext _context;

        public IRepository<About> Abouts { get; }

        public IRepository<Skill> Skills { get; }

        public IRepository<Project> Projects { get; }

        public IRepository<Experience> Experiences { get; }

        public IRepository<Education> Educations { get; }

        public IRepository<Certificate> Certificates { get; }

        public IRepository<ContactMessage> ContactMessages { get; }

        public IRepository<SocialLink> SocialLinks { get; }

        public IAdminUserRepository AdminUsers { get; }

        public UnitOfWork(PortfolioDbContext context)
        {
            _context = context;

            Abouts = new Repository<About>(context);

            Skills = new Repository<Skill>(context);

            Projects = new Repository<Project>(context);

            Experiences = new Repository<Experience>(context);

            Educations = new Repository<Education>(context);

            Certificates = new Repository<Certificate>(context);

            ContactMessages = new Repository<ContactMessage>(context);

            SocialLinks = new Repository<SocialLink>(context);

            AdminUsers = new AdminUserRepository(context);
        }

        public async Task<int> SaveAsync()
        {
            return await _context.SaveChangesAsync();
        }

        public void Dispose()
        {
            _context.Dispose();
        }
    }
}