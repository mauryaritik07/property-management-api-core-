using Microsoft.AspNetCore.Mvc;
using PropertyAPI.Data;
using PropertyAPI.Models;

namespace PropertyAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PropertyController : ControllerBase
    {
        private readonly AppDbContext db;

        public PropertyController(AppDbContext context)
        {
            db = context;
        }

        [HttpPost("add")]
        public IActionResult AddProperty(PropertyDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Title))
                return BadRequest("Title is required");

            if (dto.Price <= 0)
                return BadRequest("Price must be greater than 0");

            var user = db.Users.SingleOrDefault(x => x.userid == dto.CreatedByUserId);

            if (user == null)
                return BadRequest("Invalid user");

            Property p = new Property();

            p.Title = dto.Title;
            p.Address = dto.Address;
            p.Country_id = dto.Country_id;
            p.State_id = dto.State_id;
            p.Area = dto.Area;
            p.City = dto.City;
            p.PropertyType = dto.PropertyType;
            p.Bedrooms = dto.Bedrooms;
            p.Bathrooms = dto.Bathrooms;
            p.SizeSqft = dto.SizeSqft;
            p.Price = dto.Price;
            p.Status = dto.Status;
            p.Description = dto.Description;
            p.CreatedByUserId = dto.CreatedByUserId;
            p.CreatedAt = DateTime.Now;

            db.Properties.Add(p);
            db.SaveChanges();

            return Ok("Property added successfully");
        }

        [HttpGet("all")]
        public IActionResult GetAllProperties()
        {
            var data = from p in db.Properties
                       join u in db.Users on p.CreatedByUserId equals u.userid
                       join c in db.Countries on p.Country_id equals c.Country_id
                       join s in db.States on p.State_id equals s.State_id
                       select new
                       {
                           p.PropertyId,
                           p.Title,
                           p.Address,
                           p.Country_id,
                           p.State_id,
                           Country = c.CountryName,
                           State = s.StateName,
                           p.City,
                           p.PropertyType,
                           p.Bathrooms,
                           p.Bedrooms,
                           p.SizeSqft,
                           p.Area,
                           p.Price,
                           p.Status,
                           p.Description,
                           OwnerName = u.Name
                       };

            return Ok(data.ToList());
        }

        [HttpGet("{id}")]
        public IActionResult GetPropertyById(int id)
        {
            var data = from p in db.Properties
                       join u in db.Users on p.CreatedByUserId equals u.userid
                       join c in db.Countries on p.Country_id equals c.Country_id
                       join s in db.States on p.State_id equals s.State_id
                       where p.PropertyId == id
                       select new
                       {
                           p.PropertyId,
                           p.Title,
                           p.Address,
                           p.Country_id,
                           p.State_id,
                           Country = c.CountryName,
                           State = s.StateName,
                           p.City,
                           p.Area,
                           p.PropertyType,
                           p.Bedrooms,
                           p.Bathrooms,
                           p.SizeSqft,
                           p.Price,
                           p.Status,
                           p.Description,
                           OwnerName = u.Name
                       };

            var result = data.FirstOrDefault();

            if (result == null)
                return BadRequest("Property not found");

            return Ok(result);
        }

        [HttpPut("{id}")]
        public IActionResult UpdateProperty(int id, PropertyDto dto)
        {
            var p = db.Properties.SingleOrDefault(x => x.PropertyId == id);

            if (p == null)
                return BadRequest("Property not found");

            p.Title = dto.Title;
            p.Address = dto.Address;
            p.Country_id = dto.Country_id;
            p.State_id = dto.State_id;
            p.Area = dto.Area;
            p.City = dto.City;
            p.PropertyType = dto.PropertyType;
            p.Bedrooms = dto.Bedrooms;
            p.Bathrooms = dto.Bathrooms;
            p.SizeSqft = dto.SizeSqft;
            p.Price = dto.Price;
            p.Status = dto.Status;
            p.Description = dto.Description;

            db.SaveChanges();

            return Ok("Property updated successfully");
        }

        [HttpDelete("delete/{id}")]
        public IActionResult DeleteProperty(int id)
        {
            var p = db.Properties.SingleOrDefault(x => x.PropertyId == id);

            if (p == null)
                return BadRequest("Property not found");

            db.Properties.Remove(p);
            db.SaveChanges();

            return Ok("Property deleted successfully");
        }
        [HttpGet("countries")]
        public IActionResult GetCountries()
        {
            return Ok(db.Countries.ToList());
        }

        [HttpGet("states/{countryId}")]
        public IActionResult GetStates(int countryId)
        {
            var states = db.States.Where(x => x.Country_id == countryId).ToList();

            return Ok(states);
        }
    }
}
