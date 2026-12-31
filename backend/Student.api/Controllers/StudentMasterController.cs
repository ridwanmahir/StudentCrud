using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Student.api.Model;

namespace Student.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentMasterController : ControllerBase
    {
        private readonly Model.StudentDBContext _context;

        public StudentMasterController(Model.StudentDBContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetStudent()
        {
            var students = await _context.Student.ToListAsync();
            return Ok(students);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetStudent(int id)
        {
            var student = await _context.Student.FindAsync(id);
            return student is null ? NotFound() : Ok(student);
        }

        [HttpPost]
        public async Task<IActionResult> PostStudent([FromBody] Model.Student student)
        {
            _context.Student.Add(student);
            await _context.SaveChangesAsync();
            return Ok(student);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateStudent(int id, [FromBody] Model.Student student)
        {
            var record = await _context.Student.FindAsync(id);
            if (record == null)
            {
                return NotFound();
            }

            record.studName = student.studName;
            record.mobileNo = student.mobileNo;
            record.email = student.email;
            record.city = student.city;
            record.state = student.state;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var student = await _context.Student.FindAsync(id);
            if (student == null)
            {
                return NotFound();
            }

            _context.Student.Remove(student);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}


