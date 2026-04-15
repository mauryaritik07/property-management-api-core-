using Microsoft.AspNetCore.Mvc;
using PropertyAPI.Data;
using PropertyAPI.Models;
using System.Security.Cryptography;
using System.Text;
using System.Net;
using System.Net.Mail;

namespace PropertyAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly AppDbContext db;
        private readonly IConfiguration config;

        public UserController(AppDbContext context, IConfiguration configuration)
        {
            db = context;
            config = configuration;
        }

        [HttpPost("register")]
        public IActionResult Register(RegisterDto dto)
        {
            if (db.Users.Any(x => x.Email == dto.Email))
                return BadRequest("Email already exists");

            CreatePasswordHash(dto.Password, out byte[] hash, out byte[] salt);

            User u = new User();

            u.Name = dto.Name;
            u.Email = dto.Email;
            u.Phone = dto.Phone;
            u.Address = dto.Address;
            u.Role = "User";
            u.CreatedAt = DateTime.Now;
            u.PasswordHash = hash;
            u.PasswordSalt = salt;

            db.Users.Add(u);
            db.SaveChanges();

            return Ok("User Registered Successfully");
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDto dto)
        {
            var user = db.Users.FirstOrDefault(x => x.Email == dto.Email);

            if (user == null)
                return BadRequest("Use not found");

            if (!VerifiedHash(dto.Password, user.PasswordHash, user.PasswordSalt))
                return BadRequest("Wrong password");
            return Ok(new
            {
                user.userid,
                user.Name,
                user.Email,
                user.Role,
                user.ProfilePic

            });
        }

        private void CreatePasswordHash(string password, out byte[] passwordHash, out byte[] passwordSalt)
        {
            using (var hmac = new HMACSHA512())
            {
                passwordSalt = hmac.Key;
                passwordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(password));
            }
        }

        private bool VerifiedHash(string password, byte[] StoredHash, byte[] StoredSalt)

        {
            using (var hmac = new HMACSHA512(StoredSalt))
            {
                var computedHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(password));
                return computedHash.SequenceEqual(StoredHash);
            }
        }

        [HttpPost("changepassword")]
        public IActionResult ChangePassword(ChangePasswordDto dto)
        {
            var user = db.Users.FirstOrDefault(x => x.userid == dto.UserId); 

            if (user == null) 
                return BadRequest("User not found");

            if(!VerifiedHash(dto.OldPassword, user.PasswordHash, user.PasswordSalt))
                return BadRequest("Wrong old password");

            CreatePasswordHash(dto.NewPassword, out byte[] newHash, out byte[] newSalt);

            user.PasswordHash = newHash;
            user.PasswordSalt = newSalt;

            return Ok("Password changed successfully");
        }

        [HttpGet("profile/{id}")]
        public IActionResult GetProfile(int id)
        {
            var user = db.Users.FirstOrDefault(x => x.userid == id);
            if (user == null)
                return NotFound();

            return Ok(new
            {
                user.Name,
                user.Email,
                user.Phone,
                user.Address,
                user.ProfilePic 
            });
        }

        [HttpPut("updateprofile")]
        public IActionResult UpdateProfile(UpdateProfileDto dto)
        {
            var user = db.Users.FirstOrDefault(x => x.userid == dto.UserId);

            if (user == null)
                return NotFound();

            user.Name = dto.Name;
            user.Phone = dto.Phone;
            user.Address = dto.Address;

            db.SaveChanges();

            return Ok("Profile updated successfully");

        }

        [HttpPost("upload")]
        public IActionResult UploadProfile(IFormFile file)
        { 
            if(file == null )
                return BadRequest("No file uploaded");

            var filename = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/uploads", filename);
            using (var stream = new FileStream(path, FileMode.Create))
            {
                file.CopyTo(stream);
            }
            return Ok(filename); 

        }
        [HttpPost("saveprofilepic")]
        public IActionResult SaveProfilePic(int userId, string fileName)
        {
            var user = db.Users.FirstOrDefault(x => x.userid == userId);

            if (user == null)
                return NotFound();

            user.ProfilePic = fileName;

            db.SaveChanges();

            return Ok("Profile picture saved");
        }
        [HttpPost("forgotpassword")]
        public IActionResult ForgotPassword(string email)
        {
            var user = db.Users.FirstOrDefault(x => x.Email == email);
            if(user == null)
                return BadRequest("User not found");

            var token = Guid.NewGuid().ToString();
            user.ResetToken = token;
            user.ResetTokenExpiration = DateTime.Now.AddMinutes(2);

            db.SaveChanges();

            var resetLink = $"http://localhost:5173/resetpassword/{token}";
            var fromEmail = config["EmailSettings:Email"];
            var password = config["EmailSettings:Password"];

            var smtp = new System.Net.Mail.SmtpClient("smtp.gmail.com")
            {
                Port = 587,
                Credentials = new System.Net.NetworkCredential(fromEmail, password),
                EnableSsl = true
            };
            var mail = new System.Net.Mail.MailMessage();

            mail.From = new System.Net.Mail.MailAddress(fromEmail);
            mail.To.Add(user.Email);
            mail.Subject = "Password Reset Request";
            mail.Body = $"Click the link to reset your password: {resetLink}";

            smtp.Send(mail);

            return Ok("Reset Link Send Successfully");
        }
        [HttpPost("resetpassword")]
        public IActionResult ResetPassword(ResetPasswordDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = db.Users.FirstOrDefault(x =>
                x.ResetToken == dto.Token &&
                x.ResetTokenExpiration > DateTime.Now);

            if (user == null)
                return BadRequest("Invalid or expired token");

            if (dto.NewPassword != dto.ConfirmPassword)
                return BadRequest("Passwords do not match");

            CreatePasswordHash(dto.NewPassword, out byte[] hash, out byte[] salt);

            user.PasswordHash = hash;
            user.PasswordSalt = salt;

            user.ResetToken = null;
            user.ResetTokenExpiration = null;

            db.SaveChanges();

            return Ok("Password reset successful");
        }
    }
}