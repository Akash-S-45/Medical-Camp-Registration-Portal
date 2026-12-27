# Medical Camp Registration Portal

A full-stack web application that allows users to explore medical camps, register for camps, and contact the organizers.

The application is built using React.js for the frontend, Node.js and Express.js for the backend, and MySQL for database management.

## Features

- View available medical camps.
- Explore medical camp details.
- Register for medical camps.
- Submit contact messages.
- Store registration and contact details in MySQL.
- Responsive user interface.
- Backend API integration.
- Form validation and success notifications.

## Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- React Toastify

### Backend

- Node.js
- Express.js
- REST API
- CORS

### Database

- MySQL
- MySQL2

### Development Tools

- Visual Studio Code
- Postman
- Git
- GitHub

## Project Structure

Medical-Camp-Registration-Portal/
│
├── Medical-Camp-Frontend/
│ ├── public/
│ ├── src/
│ │ ├── assets/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── App.jsx
│ │ ├── App.css
│ │ ├── index.css
│ │ └── main.jsx
│ └── package.json
│
├── Medical-Camp-Backend/
│ ├── routes/
│ │ ├── registrationRoutes.js
│ │ └── contactRoutes.js
│ ├── db.js
│ ├── server.js
│ └── package.json
│
├── .gitignore
└── README.md

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Akash-S-45/Medical-Camp-Registration-Portal.git
```

### 2. Frontend Setup

```bash
cd Medical-Camp-Registration-Portal/Medical-Camp-Frontend
npm install
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd Medical-Camp-Registration-Portal/Medical-Camp-Backend
npm install
```

Create a `.env` file inside the backend folder and configure your database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=medical_camp_db
```

Start the backend:

```bash
npm run dev
```

### 4. Database Setup

- Start MySQL Server.
- Create a database named `medical_camp_db`.
- Create the required tables: `registrations` and `contact_messages`.

## API Endpoints

### Registration APIs

| Method | Endpoint             | Description                |
| ------ | -------------------- | -------------------------- |
| POST   | `/api/registrations` | Submit a camp registration |
| GET    | `/api/registrations` | Retrieve all registrations |

### Contact APIs

| Method | Endpoint       | Description                   |
| ------ | -------------- | ----------------------------- |
| POST   | `/api/contact` | Submit a contact message      |
| GET    | `/api/contact` | Retrieve all contact messages |

### Base URL

```text
http://localhost:5000
```

## Author

**Akash S.**

M.Sc. Information Technology

GitHub: [Akash-S-45](https://github.com/Akash-S-45)

---

## Project Status

Completed – Frontend and Backend integrated with MySQL database.
