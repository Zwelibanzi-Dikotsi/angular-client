export const environment = {
  production: false,
  // Try HTTP first to avoid SSL certificate issues during development
  // Change the port (5216) to match your .NET API if different
  // If your API uses HTTPS with proper certificates, change to https://
  apiUrl: 'http://localhost:5216/api'
};