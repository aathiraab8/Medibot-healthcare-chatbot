<<<<<<< HEAD
# Medi Bot - AI Medical Assistant

An intelligent medical chatbot with user authentication, personalized health tips, and prescription management.

## Features

### 🔐 Authentication System
- **Login Page**: Secure login with email and password
- **Registration Page**: Create account with personal health information
- **Session-Based Authentication**: All user data stored in session storage

### 📊 Dashboard Features
- **Personal Profile**: View and manage personal health details
  - Full name, email, age, gender
  - Blood group
  - Medical conditions
  
- **Prescriptions Management**: 
  - Add new prescriptions
  - View all prescriptions
  - Delete prescriptions
  - Track medication details (dosage, frequency, prescribed by, dates)

- **AI-Powered Health Tips**: 
  - Personalized health recommendations based on:
    - Age
    - Gender
    - Blood group
    - Medical conditions
  - Powered by Groq AI (Llama 3.3 70B model)
  - Refresh tips on demand

- **Integrated Chatbot**: 
  - Chat with Medi Bot directly from dashboard
  - Context-aware responses based on your profile
  - Medical information and guidance

### 💬 Main Chatbot
- Accessible from homepage
- Groq AI-powered responses
- Medical assistance and guidance
- Emoji support and file attachments

## Setup Instructions

### 1. Get Groq API Key

1. Visit [Groq Console](https://console.groq.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy your API key

### 2. Configure API Keys

Replace the Groq API key in the following files:

#### dashboard.js (Line 20)
```javascript
const GROQ_API_KEY = 'YOUR_GROQ_API_KEY_HERE';
```

#### script.js (Line 11)
```javascript
const GROQ_API_KEY = "YOUR_GROQ_API_KEY_HERE";
```

### 3. Run the Application

1. Open `index.html` in your web browser
2. Click "Login / Register" button
3. Create a new account with your details
4. Start using the dashboard!

## File Structure

```
├── index.html              # Landing page
├── login.html              # Login page
├── register.html           # Registration page
├── dashboard.html          # User dashboard
├── script.js               # Main chatbot logic
├── auth.js                 # Authentication logic
├── dashboard.js            # Dashboard functionality
├── style.css               # Landing page styles
├── auth.css                # Auth pages styles
├── dashboard.css           # Dashboard styles
└── README.md               # This file
```

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **AI Model**: Groq (Llama 3.3 70B Versatile)
- **Storage**: 
  - SessionStorage (current user session)
  - LocalStorage (user accounts)
- **Icons**: Material Symbols
- **Emoji Picker**: Emoji Mart

## Session Management

- User data is stored in **sessionStorage** (cleared when browser tab is closed)
- User accounts are stored in **localStorage** (persistent)
- Prescriptions are session-based and cleared on logout

## Security Notes

⚠️ **Important**: This is a demo application with basic authentication.

For production use:
- Implement proper backend authentication
- Use secure password hashing (bcrypt)
- Store data in a secure database
- Use HTTPS
- Implement JWT tokens
- Add rate limiting
- Sanitize user inputs

## Features in Detail

### Registration
Collect comprehensive user information:
- Full Name
- Email
- Age
- Gender (Male/Female/Other)
- Blood Group (A+, A-, B+, B-, AB+, AB-, O+, O-)
- Medical Conditions (optional)
- Password (minimum 6 characters)

### Dashboard Sections

1. **Overview**: Quick health metrics and tips
2. **Personal Details**: View profile information
3. **Prescriptions**: Manage medications
4. **Health Tips**: AI-generated personalized tips
5. **Chat with Bot**: Interactive AI assistant

### AI Health Tips

The system generates personalized health tips based on:
- User's age
- Gender
- Blood group
- Medical conditions (if any)

Tips are refreshable and cover:
- Preventive health
- Nutrition advice
- Exercise recommendations
- Lifestyle improvements

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Health tips not loading?
- Check your Groq API key is valid
- Ensure you have internet connection
- Check browser console for errors

### Login not working?
- Make sure you've registered first
- Check email and password are correct
- Clear browser cache if issues persist

### Prescriptions not saving?
- Ensure all required fields are filled
- Check that sessionStorage is enabled in your browser

## Future Enhancements

- [ ] Backend API integration
- [ ] Database storage
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Appointment scheduling
- [ ] Doctor consultation booking
- [ ] Medical report uploads
- [ ] Reminder notifications
- [ ] Multi-language support

## License

This project is for educational purposes.

## Support

For issues or questions, please contact the development team.

---

**Note**: Always consult with qualified healthcare professionals for medical advice. This chatbot is for informational purposes only.
=======
# Medibot-healthcare-chatbot
>>>>>>> 9ebb7dc1f6fcd58bd5800c7190ebb9556fc036ca
