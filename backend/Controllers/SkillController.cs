using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SkillController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public SkillController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/Skill
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var skills = await _unitOfWork.Skills.GetAllAsync();

            return Ok(skills);
        }

        // GET: api/Skill/5
        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var skill = await _unitOfWork.Skills.GetByIdAsync(id);

            if (skill == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Skill not found."
                });

            return Ok(skill);
        }

        // POST: api/Skill
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Skill skill)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.Skills.AddAsync(skill);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = skill.Id },
                skill);
        }

        // PUT: api/Skill/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Skill skill)
        {
            if (id != skill.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingSkill = await _unitOfWork.Skills.GetByIdAsync(id);

            if (existingSkill == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Skill not found."
                });

            existingSkill.SkillName = skill.SkillName;
            existingSkill.Percentage = skill.Percentage;

            await _unitOfWork.Skills.UpdateAsync(existingSkill);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Skill updated successfully."
            });
        }

        // DELETE: api/Skill/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var skill = await _unitOfWork.Skills.GetByIdAsync(id);

            if (skill == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Skill not found."
                });

            await _unitOfWork.Skills.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Skill deleted successfully."
            });
        }
    }
}