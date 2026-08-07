using Microsoft.AspNetCore.Mvc;
using Org.BouncyCastle.Crypto.Generators;
using PortfolioAPI.DTOs.Auth;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;
using PortfolioAPI.Services.Interfaces;

namespace PortfolioAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IJwtService _jwtService;

        public AuthController(
            IUnitOfWork unitOfWork,
            IJwtService jwtService)
        {
            _unitOfWork = unitOfWork;
            _jwtService = jwtService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            var existingUser = await _unitOfWork.AdminUsers.GetByUsernameAsync(request.Username);

            if (existingUser != null)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Username already exists."
                });
            }

            var user = new AdminUser
            {
                Username = request.Username,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Role = request.Role
            };

            await _unitOfWork.AdminUsers.AddAsync(user);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "User registered successfully."
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var user = await _unitOfWork.AdminUsers.GetByUsernameAsync(request.Username);

                if (user == null)
                {
                    return Unauthorized(new
                    {
                        Success = false,
                        Message = "Invalid username or password."
                    });
                }

                if (!BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
                {
                    return Unauthorized(new
                    {
                        Success = false,
                        Message = "Invalid username or password."
                    });
                }

                var token = _jwtService.GenerateToken(user);

                return Ok(new LoginResponse
                {
                    Username = user.Username,
                    Token = token
                });
            }
        }
    }
