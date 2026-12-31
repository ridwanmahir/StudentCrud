using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student.api.Model
{
    [Table("StudentMaster")]
    public class Student

    {
        [Key]
        public int studentid { get; set; }
        public required string studName { get; set; }
        public required string mobileNo { get; set; }
        public required string email{ get; set; }
       
        public  string? city { get;  set; }
        public  string? state  { get; set; }


    }
}
