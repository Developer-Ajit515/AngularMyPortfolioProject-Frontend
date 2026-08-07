namespace PortfolioAPI.Models
{
    public class Certificate
    {
        public int Id { get; set; }

        public string CertificateName { get; set; }

        public string Organization { get; set; }

        public DateTime IssueDate { get; set; }
    }
}