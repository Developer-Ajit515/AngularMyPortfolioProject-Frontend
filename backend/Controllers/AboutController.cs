using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AboutController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public AboutController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var abouts = await _unitOfWork.Abouts.GetAllAsync();

            return Ok(abouts);
        }

        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var about = await _unitOfWork.Abouts.GetByIdAsync(id);

            if (about == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "About record not found."
                });

            return Ok(about);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] About about)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.Abouts.AddAsync(about);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = about.Id },
                about);
        }

        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] About about)
        {
            if (id != about.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingAbout = await _unitOfWork.Abouts.GetByIdAsync(id);

            if (existingAbout == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "About record not found."
                });

            existingAbout.FullName = about.FullName;
            existingAbout.Designation = about.Designation;
            existingAbout.Description = about.Description;
            existingAbout.ImageUrl = about.ImageUrl;

            await _unitOfWork.Abouts.UpdateAsync(existingAbout);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "About updated successfully."
            });
        }

        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var about = await _unitOfWork.Abouts.GetByIdAsync(id);

            if (about == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "About record not found."
                });

            await _unitOfWork.Abouts.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "About deleted successfully."
            });
        }
    }
}