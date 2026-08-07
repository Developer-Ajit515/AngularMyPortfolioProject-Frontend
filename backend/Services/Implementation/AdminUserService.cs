using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;
using PortfolioAPI.Services.Interfaces;

namespace PortfolioAPI.Services.Implementations
{
    public class AdminUserService : Service<AdminUser>, IAdminUserService
    {
        private readonly IAdminUserRepository _repository;

        public AdminUserService(IAdminUserRepository repository)
            : base(repository)
        {
            _repository = repository;
        }

        public async Task<AdminUser?> GetByUsernameAsync(string username)
        {
            return await _repository.GetByUsernameAsync(username);
        }
    }
}