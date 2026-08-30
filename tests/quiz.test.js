const request = require('supertest');
const app = require('../server');
const Quiz = require('../models/Quiz');
const User = require('../models/User');
let authToken;
let userId;

describe('Quiz Tests', () => {
  beforeEach(async () => {
    await Quiz.deleteMany({});
    await User.deleteMany({});
    
    // Create test user
    const user = new User({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    });
    await user.save();
    userId = user._id;

    // Login and get token
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });
    authToken = loginResponse.body.token;
  });

  describe('GET /api/quizzes', () => {
    beforeEach(async () => {
      await new Quiz({
        title: 'Test Quiz',
        domain: 'cybersecurity',
        difficulty: 'beginner',
        totalQuestions: 10,
        questions: [],
        isPublished: true,
        createdBy: userId
      }).save();
    });

    it('should return all published quizzes', async () => {
      const response = await request(app)
        .get('/api/quizzes');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
    });

    it('should filter by domain', async () => {
      const response = await request(app)
        .get('/api/quizzes?domain=cybersecurity');

      expect(response.status).toBe(200);
      expect(response.body.length).toBe(1);
      expect(response.body[0].domain).toBe('cybersecurity');
    });
  });

  describe('POST /api/quizzes', () => {
    it('should create a new quiz', async () => {
      const response = await request(app)
        .post('/api/quizzes')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'New Quiz',
          domain: 'networking',
          difficulty: 'intermediate',
          timeLimit: 30,
          passingScore: 70,
          questions: [
            {
              question: 'Test question',
              options: ['A', 'B', 'C'],
              correctAnswer: 0
            }
          ]
        });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('New Quiz');
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .post('/api/quizzes')
        .send({
          title: 'New Quiz',
          domain: 'networking',
          difficulty: 'intermediate',
          questions: []
        });

      expect(response.status).toBe(401);
    });
  });
});
