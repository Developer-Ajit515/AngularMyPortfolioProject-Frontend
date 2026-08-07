using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SocialLinkController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public SocialLinkController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/SocialLink
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var socialLinks = await _unitOfWork.SocialLinks.GetAllAsync();

            return Ok(socialLinks);
        }

        // GET: api/SocialLink/5
        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var socialLink = await _unitOfWork.SocialLinks.GetByIdAsync(id);

            if (socialLink == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Social link not found."
                });

            return Ok(socialLink);
        }

        // POST: api/SocialLink
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] SocialLink socialLink)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.SocialLinks.AddAsync(socialLink);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = socialLink.Id },
                socialLink);
        }

        // PUT: api/SocialLink/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] SocialLink socialLink)
        {
            if (id != socialLink.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingSocialLink = await _unitOfWork.SocialLinks.GetByIdAsync(id);

            if (existingSocialLink == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Social link not found."
                });

            existingSocialLink.Platform = socialLink.Platform;
            existingSocialLink.Url = socialLink.Url;

            await _unitOfWork.SocialLinks.UpdateAsync(existingSocialLink);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Social link updated successfully."
            });
        }

        // DELETE: api/SocialLink/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var socialLink = await _unitOfWork.SocialLinks.GetByIdAsync(id);

            if (socialLink == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Social link not found."
                });

            await _unitOfWork.SocialLinks.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Social link deleted successfully."
            });
        }
    }
}
