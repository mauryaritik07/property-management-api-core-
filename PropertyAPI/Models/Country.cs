using System.ComponentModel.DataAnnotations;

namespace PropertyAPI.Models
{
    public class Country
    {
        [Key] 
        public int Country_id { get; set; }

        public string CountryName { get; set; }


    }
}
