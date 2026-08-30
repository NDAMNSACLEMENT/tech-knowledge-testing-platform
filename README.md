# Tech Knowledge Testing Platform

## Overview
A comprehensive web platform that enables users to test their knowledge and competencies in cybersecurity, IT, and related technical fields. The platform features adjustable difficulty levels, diverse topics, progress tracking, and a competitive leaderboard.

## Features

### Core Features
- **User Authentication**: Secure registration and login system
- **Multiple Domains**: Cybersecurity, Networking, Cloud Computing, Database, Web Development, DevOps, Ethical Hacking, Cryptography, and more
- **Difficulty Levels**: Beginner, Intermediate, Advanced, and Expert
- **Quiz Types**: Multiple choice, True/False, Fill in the blanks, and Coding challenges
- **Timed Quizzes**: Time-limited assessments to challenge users
- **Instant Feedback**: Immediate scoring and detailed results
- **Progress Tracking**: View completed quizzes and performance history
- **Leaderboard**: Competitive ranking system based on total scores
- **User Profiles**: Customizable profiles with skill levels and interests

### Technical Features
- Responsive web design (Mobile, Tablet, Desktop)
- RESTful API architecture
- JWT-based authentication
- MongoDB database for data persistence
- Secure password hashing with bcryptjs

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

### Frontend
- **Language**: HTML5, CSS3, JavaScript (Vanilla)
- **Architecture**: Single Page Application (SPA)
- **Styling**: Custom CSS with responsive design

## Project Structure

```
tech-knowledge-testing-platform/
├── public/
│   ├── index.html              # Main HTML file
│   ├── js/
│   │   ├── app.js              # Main application logic
│   │   └── api.js              # API client
│   └── styles/
│       ├── main.css            # Main styles
│       └── responsive.css      # Responsive design
├── routes/
│   ├── auth.js                 # Authentication routes
│   ├── quizzes.js              # Quiz routes
│   ├── users.js                # User routes
│   └── results.js              # Result routes
├── models/
│   ├── User.js                 # User schema
│   ├── Quiz.js                 # Quiz schema
│   └── Result.js               # Result schema
├── middleware/
│   └── auth.js                 # Authentication middleware
├── server.js                   # Server entry point
├── package.json                # Dependencies
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- npm or yarn

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tech-knowledge-testing-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB URI and JWT secret:
   ```
   MONGODB_URI=mongodb://localhost:27017/tech-knowledge-platform
   JWT_SECRET=your-secret-key-here
   PORT=5000
   ```

4. **Start MongoDB**
   ```bash
   # Using local MongoDB
   mongod
   
   # Or use MongoDB Atlas (update MONGODB_URI in .env)
   ```

5. **Start the server**
   ```bash
   npm start
   # Or for development with auto-reload
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Serve static files**
   The frontend is served from the `public/` directory by Express.js
   Open `http://localhost:5000` in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Quizzes
- `GET /api/quizzes` - Get all published quizzes (with filters)
- `GET /api/quizzes/:id` - Get quiz details
- `POST /api/quizzes` - Create new quiz (authenticated)
- `PUT /api/quizzes/:id` - Update quiz (authenticated)

### Results
- `POST /api/results` - Submit quiz results
- `GET /api/results/user/history` - Get user's quiz history
- `GET /api/results/:resultId` - Get result details

### Users
- `GET /users/profile` - Get user profile (authenticated)
- `PUT /users/profile` - Update user profile (authenticated)
- `GET /users/leaderboard` - Get leaderboard

## Usage Guide

### For Users

1. **Register/Login**
   - Create an account or login with existing credentials
   - Set your skill level and interests

2. **Browse Quizzes**
   - Filter by domain and difficulty level
   - Search for specific topics

3. **Take a Quiz**
   - Start a quiz and answer questions within the time limit
   - Navigate between questions
   - Submit when complete

4. **View Results**
   - See immediate score and feedback
   - Review detailed performance
   - Track progress on profile

5. **Check Leaderboard**
   - See top performers
   - Compete with other users

### For Administrators

1. **Create Quizzes**
   - Add new quizzes with multiple question types
   - Set difficulty, time limits, and passing scores
   - Publish when ready

2. **Manage Content**
   - Update existing quizzes
   - Add explanations for answers
   - Organize by domains and tags

## Database Schema

### User Schema
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  firstName: String,
  lastName: String,
  skillLevel: String (beginner|intermediate|advanced|expert),
  interests: [String],
  completedQuizzes: [{ quizId, score, completedAt }],
  totalScore: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Quiz Schema
```javascript
{
  title: String (required),
  description: String,
  domain: String (required),
  difficulty: String (required),
  timeLimit: Number (minutes),
  totalQuestions: Number,
  passingScore: Number (percentage),
  questions: [{
    question: String,
    questionType: String,
    options: [String],
    correctAnswer: Mixed,
    explanation: String,
    points: Number
  }],
  createdBy: ObjectId (ref: User),
  isPublished: Boolean,
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Result Schema
```javascript
{
  userId: ObjectId (ref: User, required),
  quizId: ObjectId (ref: Quiz, required),
  score: Number,
  maxScore: Number,
  percentage: Number,
  passed: Boolean,
  timeTaken: Number (seconds),
  answers: [{
    questionId: ObjectId,
    userAnswer: Mixed,
    correctAnswer: Mixed,
    isCorrect: Boolean,
    pointsEarned: Number
  }],
  feedback: String,
  completedAt: Date
}
```

## Future Enhancements

- [ ] Video tutorials and learning materials
- [ ] Practice mode with unlimited attempts
- [ ] Discussion forums
- [ ] Certification upon completion
- [ ] Social features (friend requests, study groups)
- [ ] Mobile app (React Native/Flutter)
- [ ] AI-powered question generation
- [ ] Real-time code execution for coding challenges
- [ ] Detailed analytics and reporting
- [ ] Email notifications

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@techquizpro.com or open an issue on GitHub.

## Roadmap

### Phase 1 (Current)
- [x] Basic user authentication
- [x] Quiz creation and management
- [x] Quiz taking functionality
- [x] Results tracking
- [x] Leaderboard

### Phase 2
- [ ] Admin dashboard
- [ ] Quiz analytics
- [ ] User badges and achievements
- [ ] Study materials

### Phase 3
- [ ] Mobile application
- [ ] AI recommendations
- [ ] Certification system
