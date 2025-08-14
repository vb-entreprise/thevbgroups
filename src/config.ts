// API Configuration
export const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api'  // Production URL - use relative path
  : 'http://localhost:3001/api';   // Development URL

// Direct email service URL for file uploads
export const EMAIL_SERVICE_URL = process.env.NODE_ENV === 'production'
  ? '/api'  // Production URL - use relative path through proxy
  : 'http://localhost:3001/api';   // Development URL 