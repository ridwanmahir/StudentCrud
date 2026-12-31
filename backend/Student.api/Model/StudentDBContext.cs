using Microsoft.EntityFrameworkCore;

namespace Student.api.Model
{
    public class StudentDBContext : DbContext
    {
        public StudentDBContext(DbContextOptions<StudentDBContext> options) : base(options)
        {
        }
        public DbSet<Student> Student { get; set; }

    }
}
