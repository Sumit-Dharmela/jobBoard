# HireHub - Full Stack Job Board Platform

A complete job board web application where **recruiters** can post jobs and manage applicants, and **candidates** can browse, search, and apply for jobs — built with the MERN stack.

---

## 🚀 Live Demo
> Deploy using the steps below and add your live link here

---

## 📸 Screenshots

| Page | Description |
|------|-------------|
| Home | Landing page with stats and how-it-works |
| Jobs | Browse all jobs with search & filter |
| Job Detail | Full job info + apply with cover letter |
| Register/Login | Role-based auth (recruiter / candidate) |
| Recruiter Dashboard | Manage posted jobs, toggle open/close, delete |
| Applicants | View all applicants per job, change their status |
| My Applications | Candidate tracks all their applications + status |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Styling | Custom CSS (no framework) |
| Deployment | Vercel (frontend) + Render (backend) + MongoDB Atlas |

---

## ✨ Features

### Candidate
- Register / Login as candidate
- Browse all open jobs with real-time search & filter (title, location, job type)
- View full job detail page
- Apply with a cover letter (one application per job enforced)
- Dashboard showing all applications with live status updates

### Recruiter
- Register / Login as recruiter
- Post new jobs (title, company, location, type, salary, skills, description)
- Dashboard with stats (total jobs, applications)
- View all applicants per job with their skills
- Read cover letters in a modal
- Update applicant status (Pending → Reviewed → Accepted/Rejected)
- Close or reopen job postings
- Delete job postings

### Security
- JWT-based authentication
- Passwords hashed with bcrypt (salt rounds: 10)
- Role-based middleware (`protect`, `recruiterOnly`, `candidateOnly`)
- Ownership checks — recruiters can only edit/delete their own jobs

---

## 📁 Project Structure

```
hirehub/
├── server/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   └── applicationController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── applicationRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── JobDetail.jsx
│   │   │   ├── PostJob.jsx
│   │   │   ├── RecruiterDashboard.jsx
│   │   │   ├── MyApplications.jsx
│   │   │   └── Applicants.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
│
├── package.json
└── README.md
```

---

## ⚙️ Setup & Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/hirehub.git
cd hirehub
```

### 2. Set up the backend
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Set up the frontend
```bash
cd ../client
npm install
```

### 4. Run both together (from root)
```bash
cd ..
npm install
npm run dev
```

The backend runs on `http://localhost:5000` and frontend on `http://localhost:3000`.

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | Private | Get logged-in user |

### Jobs
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/jobs | Public | Get all jobs (with filters) |
| GET | /api/jobs/:id | Public | Get single job |
| POST | /api/jobs | Recruiter | Create a job |
| PUT | /api/jobs/:id | Recruiter (owner) | Update job |
| DELETE | /api/jobs/:id | Recruiter (owner) | Delete job |
| GET | /api/jobs/recruiter/myjobs | Recruiter | Get own posted jobs |

### Applications
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/applications/:jobId | Candidate | Apply for job |
| GET | /api/applications/myapplications | Candidate | Get my applications |
| GET | /api/applications/job/:jobId | Recruiter | Get applicants for job |
| PATCH | /api/applications/:id/status | Recruiter | Update application status |

---

## 🌐 Deployment

### Backend → Render
1. Push code to GitHub
2. Create new Web Service on [render.com](https://render.com)
3. Set root directory to `server`
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`
5. Start command: `npm start`

### Frontend → Vercel
1. Create new project on [vercel.com](https://vercel.com)
2. Set root directory to `client`
3. Add environment variable: `REACT_APP_API_URL=https://your-render-url.onrender.com/api`
4. Update `client/src/utils/api.js` baseURL to use `process.env.REACT_APP_API_URL`

### Database → MongoDB Atlas
1. Create free cluster at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Create database user and get connection string
3. Add to Render env as `MONGO_URI`

---

## 🔮 Future Improvements
- Email notifications on application status change (Nodemailer)
- Resume/PDF upload (Cloudinary or AWS S3)
- Pagination on jobs listing
- Bookmark / save jobs
- Company profile pages
- Admin panel

---

## 👨‍💻 Author
Built as a portfolio project by Sumit Dharmela
GitHub: https://github.com/Sumit-Dharmela
LinkedIn:https://www.linkedin.com/in/sumit-dharmela
