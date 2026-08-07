using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public ProjectController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/Project
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var projects = await _unitOfWork.Projects.GetAllAsync();

            return Ok(projects);
        }

        // GET: api/Project/5
        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var project = await _unitOfWork.Projects.GetByIdAsync(id);

            if (project == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Project not found."
                });

            return Ok(project);
        }

        // POST: api/Project
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Project project)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.Projects.AddAsync(project);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = project.Id },
                project);
        }

        // PUT: api/Project/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Project project)
        {
            if (id != project.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingProject = await _unitOfWork.Projects.GetByIdAsync(id);

            if (existingProject == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Project not found."
                });

            existingProject.Title = project.Title;
            existingProject.Description = project.Description;
            existingProject.GitHubUrl = project.GitHubUrl;
            existingProject.LiveUrl = project.LiveUrl;
            existingProject.ImageUrl = project.ImageUrl;

            await _unitOfWork.Projects.UpdateAsync(existingProject);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Project updated successfully."
            });
        }

        // DELETE: api/Project/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var project = await _unitOfWork.Projects.GetByIdAsync(id);

            if (project == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Project not found."
                });

            await _unitOfWork.Projects.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Project deleted successfully."
            });
        }
    }
}
