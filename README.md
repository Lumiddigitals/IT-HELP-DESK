# IT Help Desk Ticketing and Support Management System

## 1. Project Overview

The IT Help Desk Ticketing and Support Management System is a backend application designed to help organizations manage IT support requests efficiently.

The system allows employees to report technical problems, support staff to handle assigned tickets, and administrators to manage ticket assignments and monitor support activities.

The application provides secure authentication, role-based authorization, ticket management, and request validation.

## 2. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB Atlas** – Cloud database.
- **Mongoose** – MongoDB object data modelling.
- **JSON Web Token (JWT)** – User authentication.
- **bcrypt** – Password hashing.
- **express-validator** – Request validation.
- **dotenv** – Environment variable management.

## 3. System User Roles

The system supports three user roles:

### Employee

- Register and log in.
- Create support tickets.
- View tickets they created.
- Update their own open tickets.
- Cannot assign tickets or change ticket status.

### Support Staff

- Log in securely.
- View tickets assigned to them.
- Update assigned ticket information.
- Update the status of assigned tickets.

### Administrator

- Log in securely.
- View all support tickets.
- Assign tickets to active support staff.
- Update ticket information and status.

## 4. Core Features

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Role-based access control.
- Support ticket creation.
- Ticket retrieval and updates.
- Ticket assignment.
- Ticket status management.
- Input validation.
- Centralized error handling.
- MongoDB database integration.

## 5. Ticket Categories

The system supports the following ticket categories:

- Hardware
- Software
- Network
- Account Access
- Other

## 6. Ticket Statuses

Tickets can have the following statuses:

- Open
- Assigned
- In Progress
- Resolved
- Closed

## 7. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- MongoDB Atlas account
- Visual Studio Code
- Postman

### Clone the Repository

```bash
git clone https://github.com/Lumiddigitals/IT-HELP-DESK.git
```

### Navigate into the Project

```bash
cd IT-HELP-DESK
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Replace the placeholder values with your actual configuration.

**Security:** Never upload your `.env` file or expose your database credentials and JWT secret.

### Start the Application

```bash
npm start
```

The server should start on port 3000 after successfully connecting to MongoDB.

## 8. API Endpoints

Base URL:

`http://localhost:3000/api/v1`

### Authentication Endpoints

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| POST   | `/auth/register` | Register a user |
| POST   | `/auth/login`    | Log in a user   |

### Ticket Endpoints

| Method | Endpoint              | Description                 | Access                        |
| ------ | --------------------- | --------------------------- | ----------------------------- |
| POST   | `/tickets`            | Create a ticket             | Authenticated users           |
| GET    | `/tickets`            | Retrieve accessible tickets | Authenticated users           |
| GET    | `/tickets/:id`        | Retrieve a specific ticket  | Authorized users              |
| PATCH  | `/tickets/:id`        | Update ticket information   | Authorized users              |
| PATCH  | `/tickets/:id/assign` | Assign a ticket             | Administrator                 |
| PATCH  | `/tickets/:id/status` | Update ticket status        | Support staff / Administrator |

## 9. Authentication

Protected endpoints require a valid JWT.

In Postman:

1. Open the Authorization tab.
2. Select Bearer Token.
3. Enter the token received after login.

The application verifies the token before allowing access to protected resources.

## 10. Security Measures

The application implements:

- Password hashing using bcrypt.
- JWT authentication.
- Role-based authorization.
- Request validation.
- Restricted access to tickets based on user roles.
- Protection against unauthorized ticket assignment.
- Environment variables for sensitive configuration.

## 11. Project Structure

```text
IT-HELP-DESK/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── ticketcontroller.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   ├── user.js
│   │   └── ticket.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── ticketRoutes.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   └── ticketService.js
│   │
│   ├── validators/
│   │   ├── authValidator.js
│   │   └── ticketValidator.js
│   │
│   └── server.js
│
├
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 12. Testing

The API endpoints were tested using Postman.

Testing covered:

- Successful user registration and login.
- Ticket creation and retrieval.
- Ticket updates.
- Authentication failures.
- Role-based access restrictions.
- Administrator ticket assignment.
- Support staff ticket status updates.
- Invalid request data.

## 13. Conclusion

The IT Help Desk Ticketing and Support Management System provides a structured backend solution for managing organizational IT support requests.

It uses authentication, authorization, validation, and database management to support secure ticket handling and improve the organization of IT support activities.
