# Gate Portal - React Authentication App

A production-ready React TypeScript application featuring complete user authentication with sign up, sign in, and protected application pages.

## 🚀 Features

### Authentication
- **Sign Up** with comprehensive validation:
  - Email format validation
  - Name minimum 3 characters
  - Password requirements:
    - Minimum 8 characters
    - At least one letter
    - At least one number
    - At least one special character
- **Sign In** with email and password
- **Protected Routes** requiring authentication
- **Session Management** with localStorage persistence
- **Logout** functionality

### Technical Features
- **TypeScript** for type safety
- **React Router** for navigation
- **React Context** for state management
- **Modern UI** with responsive design
- **Form Validation** with real-time feedback
- **Error Handling** with user-friendly messages
- **Loading States** for better UX
- **Production Ready** code architecture

## 🛠️ Tech Stack

- **React 18** with hooks
- **TypeScript** for type safety
- **Vite** for fast development and building
- **React Router Dom** for routing
- **CSS3** with modern styling techniques
- **ESLint** for code quality

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Custom button component
│   ├── Card.tsx        # Card container component
│   ├── Input.tsx       # Form input component
│   └── ProtectedRoute.tsx # Route protection
├── context/            # React Context
│   └── AuthContext.tsx # Authentication state management
├── pages/              # Page components
│   ├── ApplicationPage.tsx # Protected app page
│   ├── SignInPage.tsx     # Login form
│   └── SignUpPage.tsx     # Registration form
├── types/              # TypeScript definitions
│   └── auth.ts         # Authentication types
├── utils/              # Utility functions
│   └── validation.ts   # Form validation logic
├── App.tsx             # Main app component with routing
├── App.css             # Application styles
└── main.tsx            # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- **Backend server running on http://localhost:3000** with the authentication endpoints

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gate-portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

### Other Commands

```bash
npm run lint        # Run ESLint
npm run type-check  # Type check without emitting
npm run preview     # Preview production build
```

## 🔐 Authentication Flow

1. **Default Route**: Redirects unauthenticated users to sign in
2. **Sign Up**: New users can create an account with validation
3. **Sign In**: Existing users can authenticate
4. **Protected Route**: Authenticated users access the main application
5. **Session Persistence**: Users remain logged in across browser sessions
6. **Logout**: Users can securely end their session

## 🎨 UI/UX Features

- **Responsive Design**: Works on mobile, tablet, and desktop
- **Modern Gradients**: Beautiful background styling
- **Card-based Layout**: Clean, organized interface
- **Real-time Validation**: Instant feedback during form input
- **Loading States**: Visual feedback during async operations
- **Error States**: Clear error messaging
- **Accessibility**: Focus states and keyboard navigation

## 🔧 Backend Integration

### API Endpoints
The application is configured to work with a backend server running on `http://localhost:3000` with the following endpoints:

- **POST `/users/signup`** - User registration
  ```json
  {
    "email": "user@example.com",
    "name": "John Doe", 
    "password": "SecurePass123!"
  }
  ```

- **POST `/users/login`** - User authentication
  ```json
  {
    "email": "user@example.com",
    "password": "SecurePass123!"
  }
  ```

- **GET `/users/me`** - Get current user (requires Bearer token)
  ```
  Authorization: Bearer <jwt_token>
  ```

### Authentication Flow
1. **Sign Up/Login**: User submits credentials → Backend validates → Returns user data + JWT token
2. **Token Storage**: JWT token stored in localStorage as `gate-portal-token`
3. **Protected Requests**: Token included in Authorization header for authenticated endpoints
4. **Session Validation**: On app startup, validates existing token with `/users/me`
5. **Logout**: Removes token from localStorage

### API Service
The [authApi service](src/services/authApi.ts) handles:
- HTTP requests to backend endpoints
- JWT token management (storage, retrieval, removal)
- Error handling with proper error types
- Request/response formatting

### Environment Variables
For production deployment, you may want to add:
```bash
VITE_API_URL=your-api-endpoint
VITE_AUTH_TIMEOUT=session-timeout-ms
```

## 🚀 Production Deployment

This application is production-ready and can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

The build process creates optimized, minified files suitable for production use.

## 🔒 Security Considerations

- Input validation on both client and server sides
- Password strength requirements
- Protected routes implementation
- Secure session management
- XSS protection through React's built-in escaping
- CSRF protection (implement on backend)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.