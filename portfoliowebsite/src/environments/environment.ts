// API base URL for the ASP.NET Core backend (PortfolioAPI).
// The `http` launch profile serves on port 5278; HTTPS redirect is disabled in
// Development so the Angular dev server can call it over http without cert prompts.
// export const environment = {
//   production: false,
//   apiUrl: 'http://localhost:5278/api',
// };


export const environment = {
  production: true,
  apiUrl: 'https://ajitportfolio.runasp.net/api'
};
