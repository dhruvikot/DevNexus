# DevNexus

A platform that serves as a central nexus for developers, featuring user management, file handling, utility tools, and real-time system monitoring capabilities.

## Features

- **User Authentication** - Secure registration, login, and profile management
- **File Management** - Upload, download, and manage files with support for multiple formats
- **User Management** - Admin panel for user administration
- **Utility Tools** - Factorial calculator, email sender, random data generator, system health monitor
- **System Monitoring** - Real-time system health, uptime tracking, and performance metrics
- **Modern UI** - Responsive design with dark/light theme support
- **Security** - JWT authentication, input validation, rate limiting, and security headers

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **Nodemailer** for email services
- **Express Validator** for input validation
- **Helmet** for security headers
- **Morgan** for request logging
- **Compression** for response compression
- **Rate Limiting** for API protection

### Frontend
- **React 18** with modern hooks
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Query** for data fetching
- **Axios** for API communication
- **React Hook Form** for form management
- **React Hot Toast** for notifications

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Option 1: One-Click Start (Windows)
```bash
# Double-click or run:
start-devhub.bat
```

### Option 2: PowerShell (Windows)
```powershell
# Run in PowerShell:
.\start-devhub.ps1
```

### Option 3: Manual Installation
```bash
# Clone the repository
git clone <repository-url>
cd devhub-portfolio

# Install dependencies
npm run install:all

# Start development mode (both backend and frontend)
npm run dev
```

### Option 4: Individual Services
```bash
# Backend only
npm run start:backend

# Frontend only (in another terminal)
npm run start:frontend
```

## Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Default Login

- **Email**: `admin@devhub.com`
- **Password**: `admin123`

## Project Structure

```
devhub-portfolio/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts
│   │   └── services/      # API services
│   └── public/            # Static assets
├── server/                # Express backend
│   ├── routes/            # API routes
│   ├── models/            # Database models
│   ├── middleware/        # Custom middleware
│   └── config/            # Configuration files
├── uploads/               # File storage
├── start-devhub.bat       # Windows batch start script
├── start-devhub.ps1       # PowerShell start script
└── README.md              # This file
```

## Available Scripts

### Root Level
- `npm start` - Start backend server
- `npm run dev` - Start both backend and frontend in development mode
- `npm run start:backend` - Start backend only
- `npm run start:frontend` - Start frontend only
- `npm run build` - Build frontend for production
- `npm run install:all` - Install all dependencies

### Development
- `npm run dev:backend` - Start backend with nodemon (auto-restart)
- `npm run lint` - Run ESLint on server code
- `npm run lint:fix` - Fix ESLint issues automatically

### Testing
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

### Docker
- `npm run docker:build` - Build Docker image
- `npm run docker:run` - Run Docker container
- `npm run docker:compose` - Start with Docker Compose
- `npm run docker:down` - Stop Docker Compose

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Users
- `GET /api/users` - Get all users (with pagination)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Files
- `POST /api/files/upload` - Upload file
- `GET /api/files` - Get all files (with pagination)
- `GET /api/files/:id` - Get file by ID
- `GET /api/files/:id/download` - Download file
- `DELETE /api/files/:id` - Delete file

### Utilities
- `GET /api/utils/health` - System health check
- `POST /api/utils/factorial` - Calculate factorial
- `POST /api/utils/email` - Send email
- `POST /api/utils/random` - Generate random data

## Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs for secure password storage
- **Input Validation** - Express Validator for request validation
- **Rate Limiting** - API rate limiting to prevent abuse
- **Security Headers** - Helmet.js for security headers
- **CORS Protection** - Cross-origin resource sharing configuration
- **File Type Validation** - Secure file upload validation

## UI/UX Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Theme** - Toggle between themes
- **Modern Animations** - Smooth transitions with Framer Motion
- **Loading States** - Visual feedback during operations
- **Error Handling** - User-friendly error messages
- **Toast Notifications** - Real-time feedback for actions

## System Health Monitoring

- **Real-time Uptime** - Server uptime tracking
- **Memory Usage** - Current memory consumption
- **Environment Info** - Development/production status
- **Auto-refresh** - Updates every 30 seconds
- **Visual Indicators** - Color-coded status indicators

## Docker Support

The project includes Docker configuration for easy deployment:

```bash
# Build and run with Docker Compose
npm run docker:compose

# Or build and run individually
npm run docker:build
npm run docker:run
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill processes on ports 3000 and 5000
   npx kill-port 3000 5000
   ```

2. **MongoDB Connection Issues**
   - Ensure MongoDB is running locally
   - Check connection string in `.env` file
   - Verify MongoDB service is started

3. **Dependencies Issues**
   ```bash
   # Clean install
   rm -rf node_modules package-lock.json
   rm -rf client/node_modules client/package-lock.json
   npm run install:all
   ```

4. **Build Issues**
   ```bash
   # Clear cache and rebuild
   npm run build:frontend
   ```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## Acknowledgments

- React team for the amazing framework
- Express.js team for the robust backend framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB team for the flexible database solution

---

**If you found this project helpful, please give it a star!**