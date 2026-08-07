using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExperienceController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public ExperienceController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/Experience
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var experiences = await _unitOfWork.Experiences.GetAllAsync();

            return Ok(experiences);
        }

        // GET: api/Experience/5
        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var experience = await _unitOfWork.Experiences.GetByIdAsync(id);

            if (experience == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Experience not found."
                });

            return Ok(experience);
        }

        // POST: api/Experience
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Experience experience)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.Experiences.AddAsync(experience);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = experience.Id },
                experience);
        }

        // PUT: api/Experience/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Experience experience)
        {
            if (id != experience.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingExperience = await _unitOfWork.Experiences.GetByIdAsync(id);

            if (existingExperience == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Experience not found."
                });

            existingExperience.CompanyName = experience.CompanyName;
            existingExperience.Designation = experience.Designation;
            existingExperience.StartDate = experience.StartDate;
            existingExperience.EndDate = experience.EndDate;
            existingExperience.Description = experience.Description;

            await _unitOfWork.Experiences.UpdateAsync(existingExperience);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Experience updated successfully."
            });
        }

        // DELETE: api/Experience/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var experience = await _unitOfWork.Experiences.GetByIdAsync(id);

            if (experience == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Experience not found."
                });

            await _unitOfWork.Experiences.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Experience deleted successfully."
            });
        }
    }
}
