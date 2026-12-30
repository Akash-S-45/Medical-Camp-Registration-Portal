# 🏥 Medical Camp Registration Portal

A full-stack web application that allows users to explore medical camps, register for health checkup programs, and contact the organizers. It also provides a secure admin dashboard to manage and view participant registrations.

## 🌐 Live Demo

- **Frontend:** https://medical-camp-frontend-iota.vercel.app
- **Backend:** https://medical-camp-backend-dki6.onrender.com
- **GitHub Repository:** https://github.com/Akash-S-45/Medical-Camp-Registration-Portal

## ✨ Features

### User Features

- Browse available medical camps.
- View camp details, dates, and locations.
- Register for medical camps.
- Form validation for user inputs.
- Submit contact messages.
- Responsive user interface.

### Admin Features

- Secure admin login.
- JWT-based authentication.
- Protected admin dashboard.
- View registered participants.
- View total registration count.
- Logout functionality.

## 🛠️ Tech Stack

**Frontend**

- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- React Toastify

**Backend**

- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

**Database**

- TiDB Cloud (MySQL Compatible)
- MySQL2

**Tools & Deployment**

- Git & GitHub
- VS Code
- Vercel
- Render
- Postman

## 📂 Project Structure

```text
Medical-Camp-Registration-Portal/
│
├── Medical-Camp-Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│   └── package.json
│
├── Medical-Camp-Backend/
│   ├── middleware/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Akash-S-45/Medical-Camp-Registration-Portal.git
```

### 2. Frontend Setup

```bash
cd Medical-Camp-Frontend
npm install
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd Medical-Camp-Backend
npm install
npm start
```

### 4. Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

DB_HOST=your_database_host
DB_PORT=4000
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=medical_camp_db

FRONTEND_URL=your_frontend_url

ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD_HASH=your_bcrypt_password_hash
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own credentials. Never upload `.env` or database credentials to GitHub.

## 🔗 API Endpoints

| Method | Endpoint             | Description                     |
| ------ | -------------------- | ------------------------------- |
| POST   | `/api/registrations` | Register for a camp             |
| GET    | `/api/registrations` | View registrations (Admin only) |
| POST   | `/api/contact`       | Submit contact message          |
| GET    | `/api/contact`       | Retrieve contact messages       |
| POST   | `/api/admin/login`   | Admin authentication            |

Admin-protected endpoints require a valid JWT Bearer token.

## 🔐 Security Features

- Password hashing using bcryptjs.
- JWT-based admin authentication.
- Protected registration retrieval API.
- Input validation on backend.
- Environment variables for sensitive credentials.
- CORS configuration.

## 📱 Responsive Design

The application is designed to work across desktop, tablet, and mobile devices.

## 🚀 Deployment

- Frontend deployed using Vercel.
- Backend deployed using Render.
- Database hosted on TiDB Cloud.

## 👨‍💻 Developer

**Akash S.**

Full Stack Web Development Project

---

⭐ If you find this project useful, feel free to explore the repository!
