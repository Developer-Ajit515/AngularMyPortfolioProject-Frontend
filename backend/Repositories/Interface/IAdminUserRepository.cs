using PortfolioAPI.Models;

namespace PortfolioAPI.Repositories.Interfaces
{
    public interface IAdminUserRepository : IRepository<AdminUser>
    {
        Task<AdminUser?> GetByUsernameAsync(string username);
    }
}