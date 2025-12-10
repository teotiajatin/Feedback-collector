# 🚀 Feedback Collector

## 🧩 Project Overview

Feedback Collector is a simple full-stack web application that allows users (students, testers, or developers) to submit feedback or bug reports for their projects.

The app includes:
- A frontend form for submitting feedback.
- A backend REST API built using Node.js + Express to handle data.
- A JSON file for local data storage (no external DB needed).
- APIs that can be easily tested through TestSprite's mCP Server for endpoint validation and automation testing.

## ⚙️ Tech Stack

| Component | Technology Used |
|-----------|----------------|
| Frontend | HTML, CSS, Fetch API (JavaScript) |
| Backend | Node.js, Express.js |
| Storage | feedbacks.json (local JSON file) |
| Testing | TestSprite mCP Server (for API testing and automation) |
| Environment | Localhost (http://localhost:3000) |

## 🎯 Key Features

✅ **Submit Feedback**: Users can fill in their name, email, and message to send feedback.  
✅ **View All Feedback**: The backend provides an endpoint to fetch all stored feedback.  
✅ **Validation**: Ensures no empty fields before saving data.  
✅ **Persistent Storage**: Feedbacks are stored in a local JSON file for simplicity.  
✅ **API Testing Ready**: APIs are structured for easy testing using TestSprite.

## 🗂️ Project Structure

```
feedback-collector/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── feedbackRoutes.js
│   ├── controllers/
│   │   └── feedbackController.js
│   ├── data/
│   │   └── feedbacks.json
│   └── utils/
│       └── fileHandler.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

### Running the Application

Start the server:

```bash
npm start
```

The server will start on `http://localhost:3000`

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **API Endpoints**: 
  - POST http://localhost:3000/submit
  - GET http://localhost:3000/feedbacks

## 🖥️ Backend APIs

### 1. POST /submit

**Description**: Used to submit new feedback data.

**Request Example**:
```http
POST http://localhost:3000/submit
Content-Type: application/json

{
  "name": "Prince Kumar",
  "email": "prince@example.com",
  "message": "Loved the UI and the simplicity of this project!"
}
```

**Validation**:
- All three fields (name, email, message) are required.
- Email should contain @.

**Success Response** (200):
```json
{
  "status": "success",
  "message": "Feedback submitted successfully!",
  "data": {
    "id": 1,
    "name": "Prince Kumar",
    "email": "prince@example.com",
    "message": "Loved the UI and the simplicity of this project!",
    "timestamp": "2025-10-14T10:20:30.000Z"
  }
}
```

**Error Response** (400):
```json
{
  "status": "error",
  "message": "All fields (name, email, message) are required!"
}
```

### 2. GET /feedbacks

**Description**: Fetch all stored feedback entries.

**Request Example**:
```http
GET http://localhost:3000/feedbacks
```

**Response Example** (200):
```json
[
  {
    "id": 1,
    "name": "Prince Kumar",
    "email": "prince@example.com",
    "message": "Loved the UI and the simplicity of this project!",
    "timestamp": "2025-10-14T10:20:30.000Z"
  },
  {
    "id": 2,
    "name": "Aarav Singh",
    "email": "aarav@test.com",
    "message": "The backend API works perfectly!",
    "timestamp": "2025-10-14T10:25:42.000Z"
  }
]
```

## 💻 Frontend Usage

The frontend includes:
- A simple feedback form (name, email, message).
- A "Submit" button that sends data using fetch() to the `/submit` endpoint.
- A section that displays a success or error message after submission.

**Example flow**:
1. User fills the form
2. Clicks "Submit Feedback"
3. JS sends a POST request to `/submit`
4. Backend validates and stores
5. Confirmation message shown on the page

## 🧪 Example Use Case (for TestSprite)

TestSprite can automate the following test cases:

| Test Case | Endpoint | Method | Expected Result |
|-----------|----------|--------|-----------------|
| 1 | /submit | POST | Returns success on valid data |
| 2 | /submit | POST | Returns error when fields are empty |
| 3 | /feedbacks | GET | Returns array of all feedbacks |
| 4 | /feedbacks | GET | Status 200 & JSON format |
| 5 | /submit | POST | Should append data to feedbacks.json |

## 🌐 Project URLs

| Type | URL |
|------|-----|
| Frontend (Form Page) | http://localhost:3000 |
| API: Submit Feedback | http://localhost:3000/submit |
| API: Get Feedbacks | http://localhost:3000/feedbacks |

## 🪄 Example Output (Console/Terminal)

```
Server running on http://localhost:3000
New feedback received from Prince Kumar
Feedback stored successfully in data/feedbacks.json
```

## 🧰 Sample feedbacks.json (after few submissions)

```json
[
  {
    "id": 1,
    "name": "Prince Kumar",
    "email": "prince@example.com",
    "message": "Really helpful tutorial!",
    "timestamp": "2025-10-14T10:20:30.000Z"
  },
  {
    "id": 2,
    "name": "Anjali Sharma",
    "email": "anjali@demo.com",
    "message": "This will help students learn basic APIs.",
    "timestamp": "2025-10-14T10:25:42.000Z"
  }
]
```

## 🧠 Bonus: Testing Notes for TestSprite

- Ensure server runs on port 3000.
- Use JSON format for POST requests.
- Validate API response codes:
  - **200** → Success
  - **400** → Invalid Input
  - **500** → Server Error
- Verify that `feedbacks.json` updates after valid submission.
- Use GET `/feedbacks` to cross-check stored feedback count.

## 📝 License

ISC

