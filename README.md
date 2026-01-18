🎉 Virtual Event Management Platform – Backend

A backend system for managing virtual events, allowing users to register, authenticate securely, create events, and register for them.
The system uses Node.js, Express, and in-memory data structures, making it lightweight and easy to understand while demonstrating core backend concepts.

📌 Project Overview

The Virtual Event Management Platform Backend provides RESTful APIs to handle:
Secure user authentication
Event creation and management
Participant registration
Role-based access control (Organizer & Attendee)
Email notification simulation on successful event registration
This project is ideal for learning backend architecture, authentication, and API design.

🚀 Features
🔐 Secure Authentication
Password hashing using bcrypt
Token-based authentication using JWT

👥 User Roles
Organizer – Can create, update, and delete events
Attendee – Can view and register for events

📅 Event Management
Create, view, update, and delete events
Manage participant lists in memory

✉️ Email Notifications
Simulated asynchronous email sent on successful event registration

🧠 In-Memory Storage
No database required (arrays and objects used)
Easy to extend to MongoDB or SQL later

🧪 API Endpoints Summary
| Method | Endpoint               | Description                      |
| ------ | ---------------------- | -------------------------------- |
| POST   | `/register`            | Register a new user              |
| POST   | `/login`               | Login and receive JWT token      |
| GET    | `/events`              | View all events                  |
| POST   | `/events`              | Create a new event (Organizer)   |
| PUT    | `/events/:id`          | Update event details             |
| DELETE | `/events/:id`          | Delete an event                  |
| POST   | `/events/:id/register` | Register for an event (Attendee) |

🔒 Note: Protected routes require a valid JWT token in the Authorization header.

🧱 Data Models

👤 User Model
{
  "id": "string",
  "name": "string",
  "email": "string",
  "passwordHash": "string",
  "role": "organizer | attendee"
}

📌 Event Model
{
  "id": "string",
  "title": "string",
  "description": "string",
  "date": "YYYY-MM-DD",
  "time": "HH:MM",
  "createdBy": "userId",
  "participants": []
}

🛠️ Tech Stack
Node.js
Express.js
bcrypt – Password hashing
jsonwebtoken (JWT) – Authentication
nodemailer (mocked) – Email notifications
dotenv – Environment variable management

📁 Project Structure
src/
│
├── controllers/
│   ├── auth.controller.js
│   └── event.controller.js
│
├── routes/
│   ├── auth.routes.js
│   └── event.routes.js
│
├── middleware/
│   ├── auth.middleware.js
│   └── role.middleware.js
│
├── data/
│   ├── users.js
│   └── events.js
│
├── utils/
│   └── sendEmail.js
│
├── app.js
└── server.js