# Testing Guide

## Installation

```bash
npm install --save-dev jest supertest
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test tests/auth.test.js

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

## Test Structure

Tests are organized by feature:

```
tests/
├── auth.test.js          # Authentication tests
├── quiz.test.js          # Quiz management tests
├── results.test.js       # Results tracking tests
└── users.test.js         # User profile tests
```

## Writing Tests

### Basic Test Template

```javascript
const request = require('supertest');
const app = require('../server');

describe('Feature Name', () => {
  describe('POST /api/endpoint', () => {
    it('should do something', async () => {
      const response = await request(app)
        .post('/api/endpoint')
        .send({ key: 'value' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
    });
  });
});
```

### Test Best Practices

1. **Use descriptive test names**
   ```javascript
   it('should return 401 when no token is provided', async () => {
     // test code
   });
   ```

2. **Setup and teardown**
   ```javascript
   beforeEach(async () => {
     // Setup before each test
   });

   afterEach(async () => {
     // Cleanup after each test
   });
   ```

3. **Test both success and failure cases**
   ```javascript
   it('should create user with valid data', async () => { });
   it('should fail with invalid email', async () => { });
   it('should fail with duplicate email', async () => { });
   ```

4. **Use meaningful assertions**
   ```javascript
   expect(response.status).toBe(201);
   expect(response.body.user).toBeDefined();
   expect(response.body.user.email).toBe('test@example.com');
   ```

## Coverage Goals

- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

## CI/CD Integration

Tests run automatically on:
- Pull requests
- Commits to main branch
- Pre-deployment checks

## Debugging Tests

```bash
# Run with Node debugger
node --inspect-brk node_modules/.bin/jest --runInBand

# Print test output
console.log('Debug message');

# Focus on specific test
it.only('specific test', () => { });

# Skip test
it.skip('skipped test', () => { });
```

## Mocking

```javascript
jest.mock('../models/User');
jest.mock('../routes/auth');
```

## Performance Testing

```javascript
it('should respond in < 100ms', async () => {
  const start = Date.now();
  await request(app).get('/api/health');
  const duration = Date.now() - start;
  expect(duration).toBeLessThan(100);
});
```

## Coverage Report

```bash
npm test -- --coverage
```

Open `coverage/lcov-report/index.html` in browser to view detailed coverage report.
