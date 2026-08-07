using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;
using PortfolioAPI.Repositories.Interfaces;

namespace PortfolioAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly IUnitOfWork _unitOfWork;

        public ContactController(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // GET: api/Contact
        [Authorize]
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var contacts = await _unitOfWork.ContactMessages.GetAllAsync();

            return Ok(contacts);
        }

        // GET: api/Contact/5
        [Authorize]
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var contact = await _unitOfWork.ContactMessages.GetByIdAsync(id);

            if (contact == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Contact message not found."
                });
            }

            return Ok(contact);
        }

        // POST: api/Contact
        // Public Contact Form
        [AllowAnonymous]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ContactMessage contact)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            contact.CreatedOn = DateTime.UtcNow;

            await _unitOfWork.ContactMessages.AddAsync(contact);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Your message has been sent successfully."
            });
        }

        // PUT: api/Contact/5
        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] ContactMessage contact)
        {
            if (id != contact.Id)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Id mismatch."
                });
            }

            var existingContact = await _unitOfWork.ContactMessages.GetByIdAsync(id);

            if (existingContact == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Contact message not found."
                });
            }

            existingContact.Name = contact.Name;
            existingContact.Email = contact.Email;
            existingContact.Subject = contact.Subject;
            existingContact.Message = contact.Message;

            await _unitOfWork.ContactMessages.UpdateAsync(existingContact);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Contact message updated successfully."
            });
        }

        // DELETE: api/Contact/5
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var contact = await _unitOfWork.ContactMessages.GetByIdAsync(id);

            if (contact == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = "Contact message not found."
                });
            }

            await _unitOfWork.ContactMessages.DeleteAsync(id);
            await _unitOfWork.SaveAsync();

            return Ok(new
            {
                Success = true,
                Message = "Contact message deleted successfully."
            });
        }
    }
}