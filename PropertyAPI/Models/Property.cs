namespace PropertyAPI.Models
{
    public class Property
    {
        public int PropertyId { get; set; }
        public string Title { get; set; }
        public string Address { get; set; }
        public int Country_id { get; set; }
        public int State_id { get; set; }
        public string Area { get; set; }
        public string City { get; set; }
        public string PropertyType { get; set; }
        public int Bedrooms { get; set; }
        public int Bathrooms { get; set; }
        public decimal SizeSqft { get; set; }
        public decimal Price { get; set; }
        public string Status { get; set; }
        public string Description { get; set; }
        public DateTime CreatedAt { get; set; }
        public int CreatedByUserId { get; set; }
    }
}