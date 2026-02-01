# Backend API Specification

## ADDED Requirements

### Requirement: Health Check Endpoint
The system SHALL provide a health check endpoint at `GET /health` that returns the service status.

#### Scenario: Health check success
- **WHEN** client sends GET request to `/health`
- **THEN** response status is 200
- **AND** response body contains `{"status": "ok"}`

### Requirement: User Authentication API
The system SHALL provide user authentication endpoints for login and logout operations.

#### Scenario: User login with valid credentials
- **WHEN** client sends POST to `/api/auth/login` with valid `user_id` and `password`
- **THEN** response status is 200
- **AND** response body contains user object with id, name, email, role, avatar, points, level, verification, stats

#### Scenario: User login with invalid credentials
- **WHEN** client sends POST to `/api/auth/login` with invalid credentials
- **THEN** response status is 401
- **AND** response body contains error message

#### Scenario: User logout
- **WHEN** client sends POST to `/api/auth/logout`
- **THEN** response status is 200
- **AND** user session is invalidated

### Requirement: User Management API
The system SHALL provide user management endpoints for retrieving and updating user information.

#### Scenario: Get current user profile
- **WHEN** authenticated client sends GET to `/api/users/me`
- **THEN** response status is 200
- **AND** response body contains current user's full profile

#### Scenario: Get user by ID
- **WHEN** client sends GET to `/api/users/{user_id}`
- **THEN** response status is 200
- **AND** response body contains user profile for specified ID

#### Scenario: Update user profile
- **WHEN** authenticated client sends PATCH to `/api/users/me` with profile updates
- **THEN** response status is 200
- **AND** user profile is updated with provided fields

### Requirement: Questions API
The system SHALL provide question management endpoints matching the frontend mock data structure.

#### Scenario: List all questions
- **WHEN** client sends GET to `/api/questions`
- **THEN** response status is 200
- **AND** response body contains array of questions with id, title, content, subject, author, tags, reward, answers, views, solved, createdAt

#### Scenario: Get question by ID
- **WHEN** client sends GET to `/api/questions/{question_id}`
- **THEN** response status is 200
- **AND** response body contains full question details

#### Scenario: Create new question
- **WHEN** authenticated client sends POST to `/api/questions` with question data
- **THEN** response status is 201
- **AND** response body contains created question with generated ID

### Requirement: Resources API
The system SHALL provide knowledge resource endpoints matching the frontend mock data structure.

#### Scenario: List all resources
- **WHEN** client sends GET to `/api/resources`
- **THEN** response status is 200
- **AND** response body contains array of resources with id, title, type, category, grade, description, author, downloads, uploadedAt

#### Scenario: Get resource by ID
- **WHEN** client sends GET to `/api/resources/{resource_id}`
- **THEN** response status is 200
- **AND** response body contains full resource details

### Requirement: Volunteers API
The system SHALL provide volunteer listing and matching endpoints.

#### Scenario: List all volunteers
- **WHEN** client sends GET to `/api/volunteers`
- **THEN** response status is 200
- **AND** response body contains array of volunteers with id, name, avatar, university, major, tags, rating, helpCount, online, bio

#### Scenario: Get volunteer by ID
- **WHEN** client sends GET to `/api/volunteers/{volunteer_id}`
- **THEN** response status is 200
- **AND** response body contains full volunteer profile

### Requirement: Universities API
The system SHALL provide partner university listing endpoint.

#### Scenario: List all universities
- **WHEN** client sends GET to `/api/universities`
- **THEN** response status is 200
- **AND** response body contains array of universities with id, name, logo, volunteers, helpCount, specialties

### Requirement: CORS Configuration
The system SHALL configure CORS to allow requests from the frontend application.

#### Scenario: CORS preflight request
- **WHEN** browser sends OPTIONS request with Origin header
- **THEN** response includes Access-Control-Allow-Origin header
- **AND** response includes Access-Control-Allow-Methods header

### Requirement: Environment Configuration
The system SHALL support different configurations for dev, test, and prod environments via environment variables.

#### Scenario: Development environment
- **WHEN** `ENV=dev` is set
- **THEN** debug mode is enabled
- **AND** CORS allows localhost origins

#### Scenario: Production environment
- **WHEN** `ENV=prod` is set
- **THEN** debug mode is disabled
- **AND** CORS restricts to production domains
