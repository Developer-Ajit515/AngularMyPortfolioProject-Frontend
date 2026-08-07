using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CertificateController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public CertificateController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/Certificate
        [AllowAnonymous]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var certificates = await _unitOfWork.Certificates.GetAllAsync();

            return Ok(certificates);
        }

        // GET: api/Certificate/5
        [AllowAnonymous]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var certificate = await _unitOfWork.Certificates.GetByIdAsync(id);

            if (certificate == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Certificate not found."
                });

            return Ok(certificate);
        }

        // POST: api/Certificate
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Certificate certificate)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            await _unitOfWork.Certificates.AddAsync(certificate);
            await _unitOfWork.SaveAsync();

            return CreatedAtAction(
                nameof(GetById),
                new { id = certificate.Id },
                certificate);
        }

        // PUT: api/Certificate/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Certificate certificate)
        {
            if (id != certificate.Id)
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });

            var existingCertificate = await _unitOfWork.Certificates.GetByIdAsync(id);

            if (existingCertificate == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Certificate not found."
                });

            existingCertificate.CertificateName = certificate.CertificateName;
            existingCertificate.Organization = certificate.Organization;
            existingCertificate.IssueDate = certificate.IssueDate;

            await _unitOfWork.Certificates.UpdateAsync(existingCertificate);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Certificate updated successfully."
            });
        }

        // DELETE: api/Certificate/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var certificate = await _unitOfWork.Certificates.GetByIdAsync(id);

            if (certificate == null)
                return NotFound(new
                {
                    Success = false,
                    Message = "Certificate not found."
                });

            await _unitOfWork.Certificates.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Certificate deleted successfully."
            });
        }
    }
}
