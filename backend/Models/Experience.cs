namespace PortfolioAPI.Models
{
    public class Experience
    {
        public int Id { get; set; }

        public string CompanyName { get; set; }

        public string Designation { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public string Description { get; set; }
    }
}