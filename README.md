# 🚀 DevConnect — Full Stack Developer Platform

A production-grade platform where developers showcase skills, build portfolios, and find jobs. Built with **React + Node.js + Express + MongoDB**.

---

## 📁 Project Structure

```
devconnect/
├── backend/              # Node.js + Express API
│   ├── server.js
│   ├── config/
│   │   ├── db.js         # MongoDB connection
│   │   └── cloudinary.js # Image uploads
│   ├── models/
│   │   ├── User.js       # Developer & client profiles
│   │   └── Job.js        # Job listings
│   ├── middleware/
│   │   └── auth.js       # JWT authentication
│   └── routes/
│       ├── auth.js       # Register, login, profile
│       ├── developers.js # Developer profiles & portfolio
│       ├── jobs.js       # Job CRUD + apply + save
│       └── dashboard.js  # Dashboard stats
│
└── frontend/             # React + Vite
    └── src/
        ├── context/      # Auth context (global state)
        ├── pages/        # All page components
        ├── components/   # Navbar, Footer
        └── utils/        # Axios API client
```

---

## ⚡ Quick Start (Local Development)

### 1. Clone & Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in your values in .env
npm run dev
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`  
Frontend runs on `http://localhost:5173`

---

## 🔑 Environment Variables

### Backend `.env`
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/devconnect
JWT_SECRET=your_super_secret_jwt_key_minimum_32_chars
CLIENT_URL=http://localhost:5173

# Cloudinary (free tier works fine)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend `.env` (for production only)
```
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/password` | Change password |
| POST | `/api/auth/upload-avatar` | Upload profile photo |

### Developers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/developers` | List all (with filters) |
| GET | `/api/developers/:id` | Public profile |
| POST | `/api/developers/portfolio` | Add project |
| DELETE | `/api/developers/portfolio/:id` | Remove project |
| POST | `/api/developers/experience` | Add experience |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | List all (with filters) |
| POST | `/api/jobs` | Post a job |
| GET | `/api/jobs/:id` | Job detail |
| PUT | `/api/jobs/:id` | Update job |
| DELETE | `/api/jobs/:id` | Delete job |
| POST | `/api/jobs/:id/apply` | Apply to job |
| POST | `/api/jobs/:id/save` | Save/unsave job |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | User-specific stats |

---

## 🚀 Deployment

### Step 1: MongoDB Atlas (Free)
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free cluster
3. Add database user & get connection string
4. Whitelist IP: `0.0.0.0/0` (allow all)

### Step 2: Cloudinary (Free)
1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up free → get Cloud Name, API Key, API Secret

### Step 3: Backend → Render.com (Free)
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect GitHub repo, set root directory to `backend/`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add all environment variables

### Step 4: Frontend → Vercel (Free)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import GitHub repo, set root directory to `frontend/`
3. Add environment variable:
   - `VITE_API_URL` = your Render backend URL + `/api`
4. Deploy!

---

## ✨ Features

- 🔐 JWT Authentication (Register, Login, Protected routes)
- 👨‍💻 Developer profiles with skills, portfolio, experience
- 📸 Photo upload via Cloudinary
- 💼 Full job board with apply, save, filter
- 📊 Role-based dashboard (Developer / Client)
- 🔍 Search & filter developers and jobs
- 📱 Responsive design
- 🎨 Dark mode, modern UI

---

## 👥 User Roles

| Role | Can Do |
|------|--------|
| **Developer** | Create profile, upload photo, add portfolio, apply to jobs, save jobs |
| **Client** | Post jobs, browse developers, manage listings |
| **Admin** | Everything |
