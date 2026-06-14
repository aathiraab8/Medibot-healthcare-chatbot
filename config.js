// Configuration file for API keys
// IMPORTANT: Replace these with your actual API keys

// Groq API Configuration
// Get your free API key from: https://console.groq.com/
export const GROQ_API_KEY = import.meta.env.GROQ_API_KEY;
export const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Model Configuration
export const GROQ_MODEL = 'llama-3.3-70b-versatile';

// API Settings
export const API_SETTINGS = {
    temperature: 0.7,
    max_tokens: 1500
};

// Instructions:
// 1. Go to https://console.groq.com/
// 2. Sign up or log in
// 3. Create a new API key
// 4. Replace 'YOUR_GROQ_API_KEY_HERE' with your actual key
// 5. Update the same key in dashboard.js and script.js files
