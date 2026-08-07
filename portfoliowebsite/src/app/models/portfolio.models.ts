// Strongly-typed contracts mirroring the PortfolioAPI backend models.
// ASP.NET Core serializes with camelCase, so property names line up 1:1.

export interface About {
  id: number;
  fullName: string;
  designation: string;
  description: string;
  imageUrl: string;
}

export interface Skill {
  id: number;
  skillName: string;
  percentage: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  gitHubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

export interface Experience {
  id: number;
  companyName: string;
  designation: string;
  startDate: string; // ISO date string
  endDate: string;   // ISO date string
  description: string;
}

export interface Education {
  id: number;
  college: string;
  degree: string;
  branch: string;
  passingYear: number;
}

export interface Certificate {
  id: number;
  certificateName: string;
  organization: string;
  issueDate: string; // ISO date string
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdOn: string; // ISO date string
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
}

// ---- Auth ----
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  username: string;
  token: string;
}
