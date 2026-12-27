# Sara Perveen — MERN Portfolio

A responsive developer portfolio built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend).

## Features
- Responsive dark portfolio with About, Skills, Experience, Projects, Achievements and Contact sections.
- Contact form posts to the Express API.
- Contact messages are saved in MongoDB.
- Email notification is sent to your inbox using SMTP (Gmail App Password supported).
- Server-side validation, rate limiting, Helmet security headers and CORS configuration.
- No secrets are committed. Configure environment variables locally and on your deployment host.

## 1. Requirements
- Node.js 20+ (Node 22 recommended)
- MongoDB Atlas account (or local MongoDB)
- Git and VS Code

## 2. Run locally

Open this project folder in VS Code. Use two terminals.

### Backend
```bash
cd backend
copy .env.example .env
npm install
npm run dev
```
Edit `backend/.env` and set `MONGODB_URI`, `CLIENT_URL`, and email settings before testing the contact form.

### Frontend
In a second terminal:
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```
Open the local URL Vite prints (usually http://localhost:5173).

## 3. MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. In Network Access, allow your deployment service to connect. For a quick initial test, `0.0.0.0/0` allows access from anywhere; use stronger restrictions when practical.
4. Choose **Connect → Drivers → Node.js**, copy the connection string and replace `<password>` and the database name.
5. Put it in `MONGODB_URI` in `backend/.env`.

## 4. Email notifications (Gmail)
For Gmail SMTP:
1. Turn on 2-Step Verification for the Gmail account that will send notifications.
2. Create a Google App Password (Google Account → Security → App passwords).
3. Set:
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=465`
   - `SMTP_SECURE=true`
   - `SMTP_USER=your-sending-gmail@gmail.com`
   - `SMTP_PASS=your-16-character-app-password`
   - `CONTACT_TO=your-inbox@gmail.com`
   - `MAIL_FROM=your-sending-gmail@gmail.com`

Use an App Password, **not your normal Gmail password**. Never share or commit `.env`.

If email is not configured, messages are still saved in MongoDB; the API response indicates that email notification was not sent.

## 5. Personalize your portfolio
Edit `frontend/src/data/profile.js`:
- Name, role, tagline, location and availability
- Email and social links
- Skills, experience, projects and achievements

Replace the sample project URLs and resume file. Put your PDF resume at `frontend/public/resume.pdf`.

The content is prefilled with a starter profile based on the information available. Review every detail before publishing.

## 6. Deploy

### Backend on Render
1. Push this project to a GitHub repository.
2. In Render, create **New → Web Service** and connect the repository.
3. Set **Root Directory** to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `backend/.env.example`, using production values:
   - `MONGODB_URI`
   - `CLIENT_URL` = your deployed frontend URL
   - SMTP settings and `CONTACT_TO`
   - `NODE_ENV=production`
7. Deploy and copy the backend URL, e.g. `https://your-api.onrender.com`.

### Frontend on Render (Static Site)
1. Create **New → Static Site** and connect the same repository.
2. Set **Root Directory** to `frontend`.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Add environment variable `VITE_API_URL` = your backend URL (no trailing slash).
6. Deploy.

After frontend deployment, update backend `CLIENT_URL` to the exact deployed frontend origin and redeploy the backend.

### SPA rewrite
If direct navigation returns 404, add a Render rewrite:
- Source: `/*`
- Destination: `/index.html`
- Action: Rewrite

## 7. Upload to GitHub from VS Code
Open the project folder in VS Code, then open Terminal:
```bash
git init
git add .
git commit -m "Build MERN developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Create an empty repository on GitHub first. Replace the remote URL with your repository URL.
If a remote already exists, check it with `git remote -v` instead of adding it again.

## API
- `GET /api/health` — API and database status
- `POST /api/contact` — validate and save a contact message, then send an email notification

Example contact payload:
```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "subject": "Project inquiry",
  "message": "I'd like to discuss a website.",
  "website": ""
}
```

## Important
- Do not commit `.env` files or real credentials.
- This starter does not include a public admin dashboard or public endpoint to list messages. Contact submissions are stored in MongoDB and emailed to the configured inbox.
- Add your real resume, contact email, social URLs and verify project facts before publishing.
