# Contributing Guide

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR-USERNAME/tech-knowledge-testing-platform.git`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Commit: `git commit -am 'Add your feature'`
6. Push: `git push origin feature/your-feature`
7. Create a Pull Request

## Development Setup

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start development server
npm run dev
```

## Code Style

- Use 2-space indentation
- Use camelCase for variables and functions
- Use PascalCase for classes
- Add comments for complex logic
- Keep functions small and focused

## Commit Messages

Follow conventional commits:

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Code style changes
refactor: Code refactoring
test: Add or update tests
chore: Maintenance tasks
```

Example:
```
feat: Add badge system for quiz completion

Implement badge models and routes for awarding
badges based on user achievements.
```

## Pull Request Process

1. Update README.md if needed
2. Add tests for new features
3. Ensure all tests pass: `npm test`
4. Update API documentation if endpoints change
5. Get approval from maintainers
6. Squash commits if necessary

## Testing

- Write tests for all new features
- Ensure existing tests pass
- Aim for 80%+ code coverage
- Run: `npm test`

## Documentation

- Update README.md for user-facing changes
- Update API_DOCUMENTATION.md for API changes
- Add JSDoc comments to functions
- Update DEPLOYMENT.md if deployment changes

## Reporting Issues

Include:
- Clear title
- Detailed description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, Node version, etc.)
- Screenshots/error logs if applicable

## Feature Requests

Include:
- Clear title
- Detailed description of feature
- Why it's needed
- Suggested implementation (optional)
- Examples/use cases

## Questions?

Open a discussion or issue with the `question` label.

## Code of Conduct

Be respectful, inclusive, and constructive in all interactions.
