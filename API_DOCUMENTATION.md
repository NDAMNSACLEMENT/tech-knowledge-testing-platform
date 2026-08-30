# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

### Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "skillLevel": "beginner"
  }
}
```

---

## Quiz Endpoints

### Get All Quizzes
**GET** `/quizzes`

**Query Parameters:**
- `domain` (optional): Filter by domain (e.g., cybersecurity, networking)
- `difficulty` (optional): Filter by difficulty (beginner, intermediate, advanced, expert)
- `search` (optional): Search by title

**Example:**
```
GET /quizzes?domain=cybersecurity&difficulty=beginner
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Cybersecurity Basics",
    "description": "Learn the fundamentals of cybersecurity",
    "domain": "cybersecurity",
    "difficulty": "beginner",
    "timeLimit": 30,
    "totalQuestions": 10,
    "passingScore": 70,
    "isPublished": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### Get Quiz Details
**GET** `/quizzes/:id`

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Cybersecurity Basics",
  "description": "Learn the fundamentals of cybersecurity",
  "domain": "cybersecurity",
  "difficulty": "beginner",
  "timeLimit": 30,
  "totalQuestions": 10,
  "passingScore": 70,
  "questions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "question": "What is a firewall?",
      "questionType": "multiple-choice",
      "options": ["Network security device", "Antivirus software", "Browser extension", "Email filter"],
      "difficulty": "easy",
      "points": 1
    }
  ],
  "isPublished": true,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Create Quiz (Authenticated)
**POST** `/quizzes`

**Request Body:**
```json
{
  "title": "Advanced Cryptography",
  "description": "Deep dive into cryptographic algorithms",
  "domain": "cryptography",
  "difficulty": "advanced",
  "timeLimit": 60,
  "passingScore": 75,
  "questions": [
    {
      "question": "What is RSA encryption?",
      "questionType": "multiple-choice",
      "options": ["Public key cryptography", "Symmetric encryption", "Hash function", "Digital signature"],
      "correctAnswer": 0,
      "explanation": "RSA is an asymmetric (public key) cryptographic algorithm.",
      "difficulty": "hard",
      "points": 2
    }
  ],
  "tags": ["cryptography", "advanced", "security"]
}
```

### Update Quiz (Authenticated)
**PUT** `/quizzes/:id`

Same body format as Create Quiz. Only quiz creator can update.

---

## Results Endpoints

### Submit Quiz Result (Authenticated)
**POST** `/results`

**Request Body:**
```json
{
  "quizId": "507f1f77bcf86cd799439011",
  "answers": [0, true, "Paris", 1],
  "timeTaken": 1245
}
```

**Response:**
```json
{
  "message": "Quiz submitted successfully",
  "result": {
    "score": 85,
    "maxScore": 100,
    "percentage": 85,
    "passed": true,
    "feedback": "Congratulations! You passed!"
  }
}
```

### Get User Results History (Authenticated)
**GET** `/results/user/history`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "quizId": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Cybersecurity Basics",
      "domain": "cybersecurity",
      "difficulty": "beginner"
    },
    "score": 85,
    "maxScore": 100,
    "percentage": 85,
    "passed": true,
    "timeTaken": 1245,
    "completedAt": "2024-01-15T14:30:00Z"
  }
]
```

### Get Result Details (Authenticated)
**GET** `/results/:resultId`

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "userId": "507f1f77bcf86cd799439010",
  "quizId": "507f1f77bcf86cd799439011",
  "score": 85,
  "maxScore": 100,
  "percentage": 85,
  "passed": true,
  "timeTaken": 1245,
  "answers": [
    {
      "questionId": "507f1f77bcf86cd799439012",
      "userAnswer": 0,
      "correctAnswer": 0,
      "isCorrect": true,
      "pointsEarned": 1
    }
  ],
  "completedAt": "2024-01-15T14:30:00Z"
}
```

---

## User Endpoints

### Get User Profile (Authenticated)
**GET** `/users/profile`

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439010",
  "username": "john_doe",
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Cybersecurity enthusiast",
  "skillLevel": "intermediate",
  "interests": ["cybersecurity", "networking"],
  "completedQuizzes": [
    {
      "quizId": "507f1f77bcf86cd799439011",
      "score": 85,
      "completedAt": "2024-01-15T14:30:00Z"
    }
  ],
  "totalScore": 850,
  "createdAt": "2024-01-01T10:00:00Z"
}
```

### Update User Profile (Authenticated)
**PUT** `/users/profile`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Updated bio",
  "skillLevel": "advanced",
  "interests": ["cybersecurity", "networking", "cloud"]
}
```

### Get Leaderboard
**GET** `/users/leaderboard`

**Query Parameters:**
- `limit` (optional): Number of results (default: 50)

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439010",
    "username": "john_doe",
    "firstName": "John",
    "lastName": "Doe",
    "totalScore": 1250,
    "skillLevel": "advanced",
    "createdAt": "2024-01-01T10:00:00Z"
  }
]
```

---

## Analytics Endpoints

### Get Dashboard Statistics (Authenticated)
**GET** `/analytics/stats`

**Response:**
```json
{
  "userRank": 45,
  "totalQuizzesCompleted": 15,
  "averageScore": 82,
  "totalQuizzesAvailable": 120,
  "totalUsers": 1500,
  "totalScore": 1230,
  "skillLevel": "intermediate"
}
```

### Get Progress by Domain (Authenticated)
**GET** `/analytics/progress`

**Response:**
```json
{
  "cybersecurity": {
    "totalAttempts": 5,
    "totalScore": 410,
    "averageScore": 82,
    "passed": 4
  },
  "networking": {
    "totalAttempts": 3,
    "totalScore": 225,
    "averageScore": 75,
    "passed": 2
  }
}
```

### Get Recommendations (Authenticated)
**GET** `/analytics/recommendations`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Networking Advanced Topics",
    "domain": "networking",
    "difficulty": "intermediate",
    "description": "Advanced networking concepts"
  }
]
```

---

## Badge Endpoints

### Get All Badges
**GET** `/badges`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439020",
    "name": "Quick Learner",
    "description": "Complete 5 quizzes in a day",
    "icon": "🚀",
    "criteria": "quiz_completion",
    "requirement": { "count": 5, "timeframe": "day" }
  }
]
```

### Get User Badges (Authenticated)
**GET** `/badges/user/earned`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439021",
    "userId": "507f1f77bcf86cd799439010",
    "badgeId": {
      "_id": "507f1f77bcf86cd799439020",
      "name": "Quick Learner",
      "description": "Complete 5 quizzes in a day",
      "icon": "🚀"
    },
    "earnedAt": "2024-01-15T14:30:00Z"
  }
]
```

---

## Notification Endpoints

### Get Notifications (Authenticated)
**GET** `/notifications`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439030",
    "type": "achievement",
    "title": "New Badge Earned!",
    "message": "You earned the 'Quick Learner' badge",
    "isRead": false,
    "createdAt": "2024-01-15T14:30:00Z"
  }
]
```

### Mark Notification as Read (Authenticated)
**PUT** `/notifications/:id/read`

### Mark All Notifications as Read (Authenticated)
**PUT** `/notifications/read-all`

### Delete Notification (Authenticated)
**DELETE** `/notifications/:id`

---

## Admin Endpoints

### Get Platform Statistics (Authenticated)
**GET** `/admin/platform-stats`

**Response:**
```json
{
  "totalUsers": 1500,
  "totalQuizzes": 120,
  "publishedQuizzes": 95,
  "totalResults": 8500,
  "averageQuizzesPerUser": 5.67
}
```

### Publish/Unpublish Quiz (Authenticated)
**PUT** `/admin/quizzes/:id/publish`

### Get Quiz Statistics (Authenticated)
**GET** `/admin/quizzes/:id/stats`

**Response:**
```json
{
  "totalAttempts": 450,
  "averageScore": 78,
  "passRate": 72,
  "averageTimeTaken": 1850
}
```

### Delete Quiz (Authenticated)
**DELETE** `/admin/quizzes/:id`

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid token"
}
```

### 403 Forbidden
```json
{
  "error": "Not authorized"
}
```

### 404 Not Found
```json
{
  "error": "Quiz not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Something went wrong!"
}
```

---

## Rate Limiting

Currently not implemented. Consider adding rate limiting middleware in production.

## CORS

CORS is enabled for all origins. In production, restrict to your frontend domain:
```javascript
const corsOptions = {
  origin: 'https://yourdomain.com',
  credentials: true
};
```
