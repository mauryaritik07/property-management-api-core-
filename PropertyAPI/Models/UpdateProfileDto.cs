namespace PropertyAPI.Models
{
    public class UpdateProfileDto
    {
        public int UserId { get; set; }
        public string Name { get; set; }
        public string Phone { get; set; }
        public string Address { get; set; }
        public string? ProfilePic { get; set;}

    }
}
