using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EducationController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public EducationController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/Education
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var educations = await _unitOfWork.Educations.GetAllAsync();

            return Ok(educations);
        }

        // GET: api/Education/5
        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var education = await _unitOfWork.Educations.GetByIdAsync(id);

            if (education == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Education not found."
                });

            return Ok(education);
        }

        // POST: api/Education
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Education education)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.Educations.AddAsync(education);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = education.Id },
                education);
        }

        // PUT: api/Education/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Education education)
        {
            if (id != education.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingEducation = await _unitOfWork.Educations.GetByIdAsync(id);

            if (existingEducation == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Education not found."
                });

            existingEducation.College = education.College;
            existingEducation.Degree = education.Degree;
            existingEducation.Branch = education.Branch;
            existingEducation.PassingYear = education.PassingYear;

            await _unitOfWork.Educations.UpdateAsync(existingEducation);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Education updated successfully."
            });
        }

        // DELETE: api/Education/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var education = await _unitOfWork.Educations.GetByIdAsync(id);

            if (education == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Education not found."
                });

            await _unitOfWork.Educations.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Education deleted successfully."
            });
        }
    }
}
