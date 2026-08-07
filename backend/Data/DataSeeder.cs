using PortfolioAPI.Models;

namespace PortfolioAPI.Data
{
    public static class DataSeeder
    {
        public static void Seed(PortfolioDbContext context)
        {
            // Ensure the default dev admin ("admin" / "Admin@123") can always log in.
            // Guarding on the specific username (not "any admin") means a pre-existing
            // admin row from earlier development can't silently block the documented
            // credentials; if that row's password doesn't match, it is repaired here.
            var admin = context.AdminUsers.FirstOrDefault(u => u.Username == "admin");
            if (admin == null)
            {
                context.AdminUsers.Add(new AdminUser
                {
                    Username = "admin",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                    Role = "Admin"
                });
            }
            else
            {
                bool matches;
                try { matches = BCrypt.Net.BCrypt.Verify("Admin@123", admin.PasswordHash); }
                catch { matches = false; }

                if (!matches)
                {
                    admin.PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123");
                    admin.Role = "Admin";
                }
            }

            if (!context.Abouts.Any())
            {
                context.Abouts.Add(new About
                {
                    FullName = "Ajit Singh",
                    Designation = "Full Stack .NET Developer",
                    Description = "I am a Full Stack .NET Developer specializing in building scalable web applications with ASP.NET Core and Angular. I design clean REST APIs backed by SQL Server and Entity Framework Core. I enjoy turning complex business requirements into reliable, maintainable software.",
                    ImageUrl = "assets/about.jpg"
                });
            }

            if (!context.Skills.Any())
            {
                context.Skills.AddRange(
                    new Skill { SkillName = "ASP.NET Core", Percentage = 95 },
                    new Skill { SkillName = "C#", Percentage = 92 },
                    new Skill { SkillName = "Entity Framework Core", Percentage = 90 },
                    new Skill { SkillName = "REST API", Percentage = 95 },
                    new Skill { SkillName = "Angular", Percentage = 88 },
                    new Skill { SkillName = "SQL Server", Percentage = 90 },
                    new Skill { SkillName = "JavaScript", Percentage = 85 },
                    new Skill { SkillName = "Bootstrap", Percentage = 85 }
                );
            }

            if (!context.Projects.Any())
            {
                context.Projects.AddRange(
                    new Project
                    {
                        Title = "Enterprise ERP System",
                        Description = "A modular ERP platform built with ASP.NET Core and Angular covering inventory, billing, and HR modules with role-based access control.",
                        GitHubUrl = "https://github.com/ajitsingh",
                        LiveUrl = "#",
                        ImageUrl = "assets/images/erp.jpg"
                    },
                    new Project
                    {
                        Title = "Portfolio Website",
                        Description = "A personal portfolio website with an Angular frontend and an ASP.NET Core Web API backend secured with JWT authentication.",
                        GitHubUrl = "https://github.com/ajitsingh",
                        LiveUrl = "#",
                        ImageUrl = "assets/images/portfolio.jpg"
                    },
                    new Project
                    {
                        Title = "Country CRUD App",
                        Description = "A CRUD application to manage country data with search, pagination, and validation built on ASP.NET Core Web API and SQL Server.",
                        GitHubUrl = "https://github.com/ajitsingh",
                        LiveUrl = "#",
                        ImageUrl = "assets/images/countrycrud.jpg"
                    }
                );
            }

            if (!context.Experiences.Any())
            {
                context.Experiences.AddRange(
                    new Experience
                    {
                        CompanyName = "Tech Solutions Pvt. Ltd.",
                        Designation = "Full Stack .NET Developer",
                        StartDate = new DateTime(2024, 1, 1),
                        EndDate = new DateTime(2025, 12, 31),
                        Description = "Developed and maintained enterprise web applications using ASP.NET Core, Angular, and SQL Server, and delivered secure REST APIs."
                    },
                    new Experience
                    {
                        CompanyName = "Innovatech Systems",
                        Designation = "Junior .NET Developer",
                        StartDate = new DateTime(2023, 1, 1),
                        EndDate = new DateTime(2023, 12, 31),
                        Description = "Built CRUD modules and reporting features with Entity Framework Core and contributed to code reviews and bug fixes."
                    }
                );
            }

            if (!context.Educations.Any())
            {
                context.Educations.AddRange(
                    new Education
                    {
                        College = "National Institute of Technology",
                        Degree = "B.Tech",
                        Branch = "Computer Science",
                        PassingYear = 2023
                    },
                    new Education
                    {
                        College = "City Senior Secondary School",
                        Degree = "Higher Secondary",
                        Branch = "Science",
                        PassingYear = 2019
                    }
                );
            }

            if (!context.Certificates.Any())
            {
                context.Certificates.AddRange(
                    new Certificate
                    {
                        CertificateName = "Microsoft Certified: Azure Developer Associate",
                        Organization = "Microsoft",
                        IssueDate = new DateTime(2024, 6, 15)
                    },
                    new Certificate
                    {
                        CertificateName = "Angular - The Complete Guide",
                        Organization = "Udemy",
                        IssueDate = new DateTime(2023, 9, 10)
                    }
                );
            }

            if (!context.SocialLinks.Any())
            {
                context.SocialLinks.AddRange(
                    new SocialLink { Platform = "GitHub", Url = "https://github.com/ajitsingh" },
                    new SocialLink { Platform = "LinkedIn", Url = "https://linkedin.com/in/ajitsingh" },
                    new SocialLink { Platform = "Twitter", Url = "https://twitter.com/ajitsingh" }
                );
            }

            context.SaveChanges();
        }
    }
}
