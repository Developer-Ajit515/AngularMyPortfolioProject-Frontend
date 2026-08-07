using PortfolioAPI.Models;

namespace PortfolioAPI.Repositories.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        IRepository<About> Abouts { get; }

        IRepository<Skill> Skills { get; }

        IRepository<Project> Projects { get; }

        IRepository<Experience> Experiences { get; }

        IRepository<Education> Educations { get; }

        IRepository<Certificate> Certificates { get; }

        IRepository<ContactMessage> ContactMessages { get; }

        IRepository<SocialLink> SocialLinks { get; }

        IAdminUserRepository AdminUsers { get; }

        Task<int> SaveAsync();
    }
}