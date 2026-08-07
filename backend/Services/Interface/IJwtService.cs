using PortfolioAPI.Models;

namespace PortfolioAPI.Services.Interfaces
{
    public interface IJwtService
    {
        string GenerateToken(AdminUser user);
    }
}