# Smart Event Booking – Backend

A RESTful backend API for the Smart Event Booking platform, developed using **Node.js, Express.js and MongoDB**.

The backend handles authentication, event management, ticket bookings, booking cancellation, role-based authorization and administrative operations.

## Features

### Authentication and Authorization
- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Protected API routes
- Role-based access control
- Forgot password and reset password functionality

### Event Management
- Create and manage events
- Update event details
- Publish and unpublish events
- Retrieve published events
- Retrieve individual event details
- Organizer-specific event management
- Event validation

### Booking Management
- Book event tickets
- Maximum 10 tickets per booking
- Check available ticket capacity
- Prevent overbooking
- View personal booking history
- Cancel bookings
- Restrict cancellation within 24 hours of the event
- Restore available seats after cancellation
- MongoDB transaction-based booking operations

### Admin Management
- Administrative API routes
- User management
- Event management
- Booking management
- Role-based access restrictions

### Email Integration
- Centralized email configuration
- Password reset email functionality

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Joi
- Nodemon

## Project Structure

```text
backend/
├── config/
│   └── email.js
├── middleware/
│   └── auth.js
├── models/
│   └── User.js
├── modules/
│   ├── admin/
│   │   ├── admin.routes.js
│   │   └── adminController.js
│   ├── auth/
│   │   ├── auth.controller.js
│   │   └── auth.routes.js
│   ├── bookings/
│   │   ├── booking.controller.js
│   │   └── booking.routes.js
│   └── events/
│       ├── event.controller.js
│       ├── event.model.js
│       ├── event.routes.js
│       ├── event.service.js
│       └── event.validator.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gajendrapise90-source/smart-event-booking-backend.git
```

### 2. Navigate to the backend directory

```bash
cd smart-event-booking-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create your `.env` file using the provided `.env.example` template.

```bash
copy .env.example .env
```

Configure the required values for:

- MongoDB connection
- Server port
- JWT authentication
- Email/SMTP configuration
- Other application settings defined in `.env.example`

**Important:** Never upload your actual `.env` file or expose passwords, JWT secrets or email credentials on GitHub.

### 5. Start the development server

```bash
npm run dev
```

For production:

```bash
npm start
```

The backend runs on the configured port, typically:

```text
http://localhost:5000
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | User login |
| GET | `/auth/test` | Test authentication |

Password recovery and reset functionality are also implemented.

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | List published events |
| GET | `/events/:id` | Get event details |
| POST | `/events` | Create event |
| PUT | `/events/:id` | Update event |
| PATCH | `/events/:id/publish` | Publish event |
| PATCH | `/events/:id/unpublish` | Unpublish event |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/bookings/create` | Create booking |
| GET | `/bookings/my-bookings` | Get user bookings |
| PATCH | `/bookings/:bookingId/cancel` | Cancel booking |

All protected endpoints require an appropriate authentication token and authorization.

### Authentication Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Booking Business Rules

1. Only authenticated users can book tickets.
2. Ticket quantity must be between 1 and 10.
3. Available seats are checked before booking.
4. Booking operations use MongoDB transactions.
5. Users can view their own booking history.
6. Booking cancellation is restricted within 24 hours of the event.
7. Available seats are restored after successful cancellation.

## Database

MongoDB is used as the primary database.

Mongoose manages database models and relationships.

Main collections include:

- Users
- Events
- Bookings

**Note:** Booking operations use MongoDB transactions, so the MongoDB deployment must support transactions (for example, a replica set).

## Frontend Integration

Frontend repository:

https://github.com/gajendrapise90-source/smart-event-booking-frontend

The backend provides REST APIs consumed by the React frontend.

## Backend Repository

https://github.com/gajendrapise90-source/smart-event-booking-backend

## Author

**Gajendra Pise**

Smart Event Booking – MERN Stack Project