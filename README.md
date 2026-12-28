# Medical Camp Registration Portal

A full-stack web application that allows users to explore medical camps, register for camps, and contact the organizers.

Built using React.js, Node.js, Express.js, and TiDB Cloud (MySQL compatible database).

## Live Demo

- **Frontend:** https://medical-camp-frontend-iota.vercel.app
- **Backend:** https://medical-camp-backend-dki6.onrender.com

## Features

- View available medical camps.
- Explore medical camp details.
- Register for medical camps.
- Submit contact messages.
- Store registration and contact details in a cloud database.
- Responsive user interface.
- REST API integration.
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

- TiDB Cloud (MySQL compatible)
- MySQL2

### Development Tools

- Visual Studio Code
- Postman
- Git
- GitHub

### Deployment

- Vercel – Frontend
- Render – Backend
- TiDB Cloud – Database

## Project Structure

```text
Medical-Camp-Registration-Portal/
│
├── Medical-Camp-Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── Medical-Camp-Backend/
│   ├── routes/
│   │   ├── registrationRoutes.js
│   │   └── contactRoutes.js
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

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

Create a `.env` file inside the backend folder:

```env
PORT=5000
DB_HOST=your_database_host
DB_PORT=4000
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=medical_camp_db
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

**Note:** Configure your own TiDB Cloud credentials. Never upload `.env` or database passwords to GitHub.

### 4. Database Setup

- Create a TiDB Cloud database named `medical_camp_db`.
- Create the `registrations` and `contact_messages` tables.
- Configure the database credentials in the backend `.env` file.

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

### Backend Base URL

```text
https://medical-camp-backend-dki6.onrender.com
```

## Author

**Akash S.**

M.Sc. Information Technology

GitHub: https://github.com/Akash-S-45

---

## Project Status

**Completed** – Frontend, backend, and cloud database successfully integrated and deployed.
