using System.ComponentModel.DataAnnotations;

namespace PropertyAPI.Models
{
    public class State
    {
        [Key]
        public int State_id { get; set; }

        public string StateName { get; set; }

        public int Country_id { get; set; } 
    }
}
