# TinyBank 🏦

A full-stack banking application built with React, Express, and MySQL (Aiven Cloud). Features a modern **Glassmorphism UI**, secure JWT authentication, and a celebratory confetti animation when checking your balance.

---

## ✨ Features

- **Landing Page** — Clean, animated hero section with call-to-action buttons.
- **User Registration** — Create accounts with username, email, phone, and password.
- **User Login** — Secure authentication using JWT tokens stored in HTTP-only cookies.
- **Dashboard** — Sidebar navigation, quick actions, and a balance card.
- **Check Balance** — Click "Reveal Balance" to fetch your balance from the server with a confetti celebration 🎉.
- **Glassmorphism Design** — Translucent glass panels, deep gradients, blur effects, and the `Outfit` font.
- **Vercel Ready** — Configured for seamless deployment to Vercel with serverless functions.

---

## 🛠️ Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | React 19, Vite 7, React Router 7  |
| Backend     | Node.js, Express 5                |
| Database    | MySQL (Aiven Cloud)               |
| Auth        | JWT (jsonwebtoken), bcryptjs       |
| Styling     | CSS (Glassmorphism), Outfit Font   |
| Animation   | canvas-confetti                    |
| Deployment  | Vercel (Serverless Functions)      |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **npm** v9+
- A **MySQL database** (e.g., [Aiven](https://aiven.io/))

### Installation

```bash
git clone https://github.com/Vinyas24/Tiny-Bank.git
cd Tiny-Bank
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
DB_HOST=your_mysql_host
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name
DB_PORT=your_mysql_port
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

### Initialize the Database

```bash
node server/init_db.js
```

This creates the `user` and `usertoken` tables in your MySQL database.

### Run Locally

```bash
npm start
```

This concurrently starts:
- **Backend** on `http://localhost:3000`
- **Frontend** on `http://localhost:5173`

Open `http://localhost:5173` in your browser.

---

## 📡 API Endpoints

All endpoints are prefixed with `/api/user`.

| Method | Endpoint    | Auth     | Description                     |
|--------|-------------|----------|---------------------------------|
| POST   | `/register` | No       | Register a new user             |
| POST   | `/login`    | No       | Authenticate and receive JWT    |
| GET    | `/me`       | Required | Get current user profile        |
| GET    | `/balance`  | Required | Get current user balance        |

### Register

```json
POST /api/user/register
Body: { "username": "john", "email": "john@example.com", "password": "pass123", "phone": "1234567890" }
Response: { "message": "User registered successfully", "uid": 1 }
```

### Login

```json
POST /api/user/login
Body: { "username": "john", "password": "pass123" }
Response: { "message": "Login successful", "token": "...", "role": "Customer", "username": "john", "balance": 1000 }
```

### Check Balance

```json
GET /api/user/balance
Headers: Cookie: token=<jwt_token>
Response: { "balance": 1000 }
```

---

## 🌐 Deploy to Vercel

The project includes a `vercel.json` and a serverless API wrapper (`api/index.js`).

1. Push your code to **GitHub** (make sure `.env` is in `.gitignore`).
2. Go to [vercel.com](https://vercel.com) → **Import** your GitHub repo.
3. Add your **Environment Variables** in Vercel Settings:
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`, `JWT_SECRET`
4. Click **Deploy**.

Your app will be live at `https://tiny-bank-lime.vercel.app/`.

---

## 🎨 Design

The UI uses a **Glassmorphism** aesthetic:

- **Background**: Deep gradient (`#0f2027` → `#203a43` → `#2c5364`)
- **Panels**: Semi-transparent with `backdrop-filter: blur(12px)`
- **Typography**: [Outfit](https://fonts.google.com/specimen/Outfit) — modern geometric sans-serif
- **Animations**: Fade-in effects, hover transitions, and confetti on balance reveal

---

## 📄 License

This project is for educational purposes.

---

**Made with ❤️ by [Vinyas24](https://github.com/Vinyas24)**
