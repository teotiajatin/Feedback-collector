# Feedback Collector - Product Requirements Document

## Project Overview
Feedback Collector is a simple full-stack web application that allows users to submit feedback or bug reports for their projects.

## Features

### 1. Submit Feedback
- Users can submit feedback with name, email, and message
- All fields are required
- Email must contain @ symbol
- Feedback is stored in JSON file
- Returns success/error response

### 2. View All Feedbacks
- Users can retrieve all stored feedbacks
- Returns array of feedback objects
- Each feedback includes id, name, email, message, and timestamp

### 3. Frontend Display
- Form to submit feedback
- Display all submitted feedbacks
- Success/error messages

## Technical Stack
- Backend: Node.js, Express.js
- Frontend: HTML, CSS, JavaScript (Vanilla)
- Storage: JSON file (feedbacks.json)
- Port: 3000

## API Endpoints

### POST /submit
- Submit new feedback
- Request body: { name, email, message }
- Response: { status, message, data }

### GET /feedbacks
- Get all feedbacks
- Response: Array of feedback objects

## Test Requirements
1. Test POST /submit with valid data
2. Test POST /submit with missing fields
3. Test POST /submit with invalid email
4. Test GET /feedbacks returns array
5. Test data persistence



