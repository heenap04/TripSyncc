# TripSync Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root directory with the following variables:
```
MONGO_URI=mongodb://localhost:27017/tripsync
PORT=3000
NODE_ENV=development
```

### 3. Start MongoDB
Make sure MongoDB is running on your system. If using local MongoDB:
```bash
mongod
```

### 4. Start the Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### POST `/api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890"
  }
}
```

#### GET `/api/auth/users`
Get all registered users (for testing purposes).

**Response:**
```json
{
  "success": true,
  "count": 1,
  "users": [
    {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890"
    }
  ]
}
```

## Testing

### Test Registration
```bash
node test-registration.js
```

### Test with cURL
```bash
# Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Get all users
curl http://localhost:3000/api/auth/users
```

## Project Structure
```
backend/
├── config/
│   └── database.js          # Database connection
├── middleware/
│   └── validation.js        # Validation middleware
├── models/
│   └── users.js            # User model
├── routes/
│   └── authRoutes.js       # Authentication routes
├── server.js               # Main server file
└── package.json
```

## Features
- ✅ User registration with validation
- ✅ Password hashing with bcrypt
- ✅ Email uniqueness validation
- ✅ CORS enabled for frontend integration
- ✅ Error handling middleware
- ✅ Separate database connection file
- ✅ Environment variable configuration 