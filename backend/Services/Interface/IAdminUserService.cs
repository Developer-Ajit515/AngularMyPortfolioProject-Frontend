using PortfolioAPI.Models;

namespace PortfolioAPI.Services.Interfaces
{
    public interface IAdminUserService : IService<AdminUser>
    {
        Task<AdminUser?> GetByUsernameAsync(string username);
    }
}