# Smart Event Booking & Management Platform

A MERN Stack-based event booking and management application that allows users to browse events, book tickets, view their bookings, and cancel eligible bookings.

## Project Overview

The backend provides REST APIs for authentication, event management, and ticket booking.

The system supports three main roles:

- **Admin:** Manages users and oversees the platform.
- **Organizer:** Creates and manages events.
- **User:** Browses events and manages ticket bookings.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

## Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── middleware/
│   ├── auth.js
│   └── tempAuth.middleware.js
│
├── models/
│   └── User.js
│
├── modules/
│   ├── auth/
│   │   ├── auth.controller.js
│   │   └── auth.routes.js
│   │
│   ├── bookings/
│   │   ├── booking.config.js
│   │   ├── booking.controller.js
│   │   ├── booking.model.js
│   │   ├── booking.routes.js
│   │   ├── booking.validation.js
│   │   ├── tempEvent.controller.js
│   │   └── tempEvent.model.js
│   │
│   └── events/
│       ├── event.controller.js
│       ├── event.middleware.js
│       ├── event.model.js
│       ├── event.routes.js
│       ├── event.service.js
│       └── event.validator.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gajendrapise90-source/smart-event-booking-backend.git
```

### 2. Navigate to the backend folder

```bash
cd smart-event-booking-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend root directory.

Add the environment variables required by your project configuration, such as:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Use the exact variable names expected by your existing configuration files.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the server

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

## API Documentation

Base URL:

```text
http://localhost:5000
```

### 1. Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

Authentication features:

- User registration and login
- Password hashing
- JWT token generation
- Protected API routes

### 2. Event Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Get events |
| GET | `/api/events/:id` | Get event details |
| POST | `/api/events` | Create event |
| PUT | `/api/events/:id` | Update event |
| PATCH | `/api/events/:id/publish` | Publish event |
| PATCH | `/api/events/:id/unpublish` | Unpublish event |

### 3. Event Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings/create` | Create a booking |
| GET | `/api/bookings/my-bookings` | Get logged-in user's bookings |
| PATCH | `/api/bookings/:bookingId/cancel` | Cancel a booking |

### Booking Request Example

**POST** `/api/bookings/create`

```json
{
  "eventId": "YOUR_EVENT_ID",
  "ticketCount": 2
}
```

For protected APIs, provide the JWT token in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Booking Management Features

- Users can browse available events.
- Authenticated users can book event tickets.
- Users can book between 1 and 10 tickets per request.
- Available ticket capacity is updated after successful booking.
- Users can view their own booking history.
- Users can cancel eligible bookings.
- Cancelled tickets are restored to available event capacity.
- Booking cancellation is restricted within 24 hours of the event.
- Duplicate cancellation is prevented.
- Users cannot view or cancel another user's bookings.
- Insufficient ticket availability is handled.
- MongoDB transactions are used for booking operations where configured.

## Security Features

- JWT-based authentication
- Password hashing
- Protected routes
- User-specific booking access
- Input validation
- Booking ownership verification
- Ticket availability checks

## Testing

APIs can be tested using Postman.

Recommended test cases:

1. User registration and login
2. JWT authentication
3. Successful ticket booking
4. Booking history
5. Booking cancellation
6. Ticket capacity restoration
7. Duplicate cancellation prevention
8. User ownership verification
9. Insufficient ticket availability
10. Cancellation within 24 hours
11. Simultaneous booking and capacity protection

## Team Responsibilities

| Team Member | Module / Responsibility |
|---|---|
| Ved | User Authentication & Management |
| Virendra | Event Management |
| Gajendra | Event Booking & Management |
| Priya | Deployment |
| Pallavi | Cloud & DevOps |

## Developer

**Gajendra Pise**

Responsibility: Event Booking & Management Backend APIs

## Repository

[Smart Event Booking Backend – GitHub](https://github.com/gajendrapise90-source/smart-event-booking-backend)

---

This project is developed as a MERN Stack Minor Project.
