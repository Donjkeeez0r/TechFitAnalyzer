# TechFit Analyzer Backend

A NestJS-based backend service that uses Google's Generative AI to analyze job-candidate skill matching. The service compares candidate technology stacks with job requirements to provide detailed match analysis.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Development](#development)
- [Testing](#testing)
- [Docker](#docker)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

TechFit Analyzer Backend is an intelligent service designed to help match job candidates with job positions based on their technical skills. It leverages Google's Gemini 2.5-flash AI model to provide:

- Skill match percentage calculation
- Identification of matching skills
- Detection of missing required skills
- Personalized advice for candidates

This service is built with [NestJS](https://nestjs.com/), a progressive Node.js framework for building efficient and scalable server-side applications.

## ✨ Features

- **AI-Powered Analysis**: Uses Google Generative AI (Gemini) to intelligently analyze job requirements
- **Skill Matching**: Compares candidate technology stack with job requirements
- **Detailed Insights**: Provides match percentage, found skills, missing skills, and recommendations
- **Input Validation**: Implements class-validator for strict request validation
- **CORS Support**: Enabled for cross-origin requests from frontend applications
- **Type-Safe**: Built with TypeScript for enhanced code reliability
- **Production Ready**: Includes proper error handling and validation pipes

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**: v8.0.0 or higher (pnpm recommended)
- **Google API Key**: Obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

Optional but recommended:
- **Docker**: For containerized deployment
- **Docker Compose**: For orchestrating multi-container setup

## 📥 Installation

### 1. Clone and Navigate to Backend

```bash
cd backend
```

### 2. Install Dependencies

Using pnpm (recommended):
```bash
pnpm install
```

Or using npm:
```bash
npm install
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
# Server Configuration
PORT=3000

# Google AI Configuration
GEMINI_API_KEY=your_google_api_key_here
```

### Getting Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key
5. Paste it into your `.env` file

**Important**: Never commit your `.env` file to version control. Add it to `.gitignore`.

## 🚀 Running the Application

### Development Mode

Start the application in watch mode with hot-reload:

```bash
pnpm run start:dev
```

Or with npm:
```bash
npm run start:dev
```

### Debug Mode

Run with debugging enabled:

```bash
pnpm run start:debug
```

### Production Mode

First, build the application:

```bash
pnpm run build
```

Then start the production server:

```bash
pnpm run start:prod
```

The application will be available at `http://localhost:3000`

## 📡 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### Analyze Job Match

**Endpoint**: `POST /ai/analyse-job`

**Description**: Analyzes how well a candidate's technology stack matches a job posting.

**Request Body**:
```json
{
  "text": "We are looking for a Senior Full Stack Developer with 5+ years of experience...",
  "userStack": ["JavaScript", "React", "Node.js", "PostgreSQL", "Docker"]
}
```

**Request Parameters**:
- `text` (string, required): The full job description or requirements
- `userStack` (array of strings, required): Candidate's list of technical skills (minimum 1 skill)

**Response Format**:
```json
{
  "match_percentage": 85,
  "found_skills": ["JavaScript", "Node.js", "Docker"],
  "missing_skills": ["Python", "AWS", "Kubernetes"],
  "advice": "Focus on learning Python and AWS services to increase your match percentage."
}
```

**Response Fields**:
- `match_percentage` (number, 0-100): Percentage match between candidate skills and job requirements
- `found_skills` (array of strings): Skills from the candidate's stack that are mentioned in the job posting
- `missing_skills` (array of strings): Key skills required in the job but missing from candidate's stack
- `advice` (string): Personalized recommendation for the candidate

**Example cURL Request**:
```bash
curl -X POST http://localhost:3000/ai/analyse-job \
  -H "Content-Type: application/json" \
  -d '{
    "text": "We are looking for a Full Stack Developer with React and Node.js experience",
    "userStack": ["JavaScript", "React", "Express", "MongoDB"]
  }'
```

**Example JavaScript/Fetch Request**:
```javascript
const response = await fetch('http://localhost:3000/ai/analyse-job', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'Senior developer needed with React, Node.js, and PostgreSQL skills',
    userStack: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'HTML', 'CSS']
  })
});

const result = await response.json();
console.log(result);
```

**Error Responses**:

- **400 Bad Request**: Invalid input format
  ```json
  {
    "statusCode": 400,
    "message": "Validation failed",
    "error": "Bad Request"
  }
  ```

- **500 Internal Server Error**: AI service error or API failure
  ```json
  {
    "statusCode": 500,
    "message": "Internal server error"
  }
  ```

## 📁 Project Structure

```
backend/
├── src/
│   ├── ai/                          # AI Module
│   │   ├── ai.controller.ts        # Route handler for AI endpoints
│   │   ├── ai.service.ts           # Business logic for AI analysis
│   │   ├── ai.module.ts            # AI module definition
│   │   └── dto/
│   │       └── analyse-job.dto.ts  # Data Transfer Object for validation
│   ├── app.controller.ts            # Main application controller
│   ├── app.service.ts               # Main application service
│   ├── app.module.ts                # Root application module
│   └── main.ts                      # Application entry point
├── test/                            # Test configuration
├── .env                             # Environment variables (not in repo)
├── .env.example                     # Example environment variables
├── package.json                     # Project dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── tsconfig.build.json              # TypeScript build configuration
├── nest-cli.json                    # NestJS CLI configuration
├── eslint.config.mjs                # ESLint configuration
└── README.md                        # This file
```

## 🛠️ Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm run build` | Compile TypeScript to JavaScript |
| `pnpm run start` | Start the application |
| `pnpm run start:dev` | Start in development mode with auto-reload |
| `pnpm run start:debug` | Start with debugging enabled |
| `pnpm run start:prod` | Start in production mode |
| `pnpm run lint` | Run ESLint and fix issues |
| `pnpm run format` | Format code with Prettier |
| `pnpm run test` | Run unit tests |
| `pnpm run test:watch` | Run tests in watch mode |
| `pnpm run test:cov` | Run tests with coverage report |
| `pnpm run test:debug` | Debug tests |
| `pnpm run test:e2e` | Run end-to-end tests |

### Code Style

The project uses:
- **ESLint**: For code linting
- **Prettier**: For code formatting
- **TypeScript**: For type safety

Run these commands before committing:
```bash
pnpm run format
pnpm run lint
```

## 🧪 Testing

### Unit Tests

Run all unit tests:
```bash
pnpm run test
```

Run tests in watch mode (re-run on file changes):
```bash
pnpm run test:watch
```

Generate coverage report:
```bash
pnpm run test:cov
```

### End-to-End Tests

Run E2E tests:
```bash
pnpm run test:e2e
```

Test files are located in the `test/` directory with the pattern `*.e2e-spec.ts`.

## 🐳 Docker

### Building the Docker Image

```bash
docker build -f backend/Dockerfile -t techfit-analyzer-backend .
```

### Running with Docker

```bash
docker run -p 3000:3000 --env-file backend/.env techfit-analyzer-backend
```

### Docker Compose

Start all services (backend):

```bash
docker-compose up
```

Start in detached mode:
```bash
docker-compose up -d
```

Stop services:
```bash
docker-compose down
```

View logs:
```bash
docker-compose logs -f backend
```

The `docker-compose.yaml` file includes:
- Backend service running on port 3000
- Environment variables loaded from `.env` file
- Auto-restart policy

## 🔧 Troubleshooting

### Issue: API returns 500 error

**Solution**:
1. Check that `GEMINI_API_KEY` is set correctly in `.env`
2. Verify your API key is valid at [Google AI Studio](https://aistudio.google.com/apikey)
3. Check internet connectivity
4. Review logs: `pnpm run start:dev`

### Issue: Port 3000 is already in use

**Solution**: Change the port in `.env`:
```env
PORT=3001
```

Or kill the process using the port:
```bash
# On Linux/Mac
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: Validation errors on requests

**Solution**: Ensure your request matches the required format:
- `text` must be a non-empty string
- `userStack` must be an array with at least 1 string element

### Issue: CORS errors from frontend

**Solution**: CORS is already enabled in `main.ts`. If you still get errors:
1. Check that the backend is running
2. Verify the frontend is using the correct backend URL
3. Check browser console for exact CORS error message

### Issue: Dependencies installation fails

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Or with npm
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Google Generative AI Documentation](https://ai.google.dev/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [NestJS Best Practices](https://docs.nestjs.com/techniques/authentication)

## 📝 License

This project is proprietary and confidential.

## 🤝 Contributing

For contributions or issues, please contact the development team.

---

**Last Updated**: April 2026

For questions or support, please refer to the main project README or contact the development team.
