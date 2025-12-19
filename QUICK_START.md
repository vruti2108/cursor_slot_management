# 🚀 Quick Start Guide - CEO Connect System

## ✅ Step 1: Backend is Running
Your backend should be running on `http://localhost:4000`

## 📋 Step 2: Setup Frontend

### 2.1 Create Frontend .env file
```powershell
cd frontend
copy env.example .env
```

The `.env` file should contain:
```env
VITE_API_URL=http://localhost:4000/api
```

### 2.2 Install Frontend Dependencies (if not done)
```powershell
npm install
```

### 2.3 Start Frontend Dev Server
```powershell
npm run dev
```

The frontend will open at `http://localhost:5173`

---

## 👤 Step 3: Create Admin User (First Time Only)

In a **new terminal window**, run:
```powershell
cd backend
npm run seed
```

This creates an admin user with:
- **Email:** `admin@example.com` (or from `SEED_ADMIN_EMAIL` in `.env`)
- **Password:** `admin123` (or from `SEED_ADMIN_PASSWORD` in `.env`)

---

## 🎯 Step 4: Test the Application

### 4.1 User Flow (Homepage)
1. Open `http://localhost:5173` in your browser
2. You'll see the homepage with "Connect with CEO" button
3. Click the button to open the form
4. Fill in:
   - Name
   - Email
   - Reason for connection
   - Preferred date & time
5. Submit the form
6. You'll see a success message

### 4.2 Admin Flow (Dashboard)
1. Go to `http://localhost:5173/admin/login`
2. Login with:
   - Email: `admin@example.com`
   - Password: `admin123`
3. You'll see the dashboard with all requests
4. Click "Approve" on any request
5. Add a custom message (optional)
6. Set confirmed date/time
7. Submit - the user will receive an email!

---

## 📧 Email Setup (Important!)

For emails to work, make sure your `backend/.env` has correct SMTP settings:
- Gmail: Use an **App Password** (not your regular password)
- The approval email will be sent to the requester's email address

---

## 🛠️ Troubleshooting

### Frontend won't start?
- Make sure backend is running first
- Check that `frontend/.env` exists and has `VITE_API_URL`

### Can't login as admin?
- Run `npm run seed` in the backend folder
- Check that the user was created in MongoDB

### Emails not sending?
- Verify SMTP credentials in `backend/.env`
- For Gmail, you need an App Password (not regular password)
- Check the backend console for email errors

---

## 📁 Project Structure

```
cursor_slot/
├── backend/          # Express API server
│   ├── src/
│   ├── .env          # Backend environment variables
│   └── package.json
├── frontend/         # React frontend
│   ├── src/
│   ├── .env          # Frontend environment variables
│   └── package.json
└── README.md
```

---

## 🎨 Features

✅ Beautiful, responsive UI with Poppins font
✅ Form validation with custom error messages
✅ Date/time picker for scheduling
✅ Admin dashboard to manage requests
✅ Email notifications on approval
✅ Custom messages from CEO
✅ Secure JWT authentication

Enjoy your CEO Connect Management System! 🎉

