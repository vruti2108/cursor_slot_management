# 🚀 Complete Setup Guide - CEO Connect Management System

**Follow these exact steps to set up the project from scratch with ZERO errors.**

---

## 📋 Prerequisites Checklist

Before starting, verify you have everything installed:

### 1. Check Node.js Installation
```powershell
node --version
```
**Expected:** Should show v18.x.x or higher (v20.x.x recommended)

**If not installed:** Download from [nodejs.org](https://nodejs.org/)

### 2. Check npm Installation
```powershell
npm --version
```
**Expected:** Should show version number (comes with Node.js)

### 3. Check Git Installation
```powershell
git --version
```
**Expected:** Should show version number

**If not installed:** Download from [git-scm.com](https://git-scm.com/)

### 4. MongoDB Atlas Account
- Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster (M0 tier)
- Get your connection string ready

### 5. Check Port Availability
```powershell
# Check if port 4000 is available (Backend)
netstat -ano | findstr :4000

# Check if port 5173 is available (Frontend)
netstat -ano | findstr :5173
```
**Expected:** No output means ports are free. If ports are in use, close those applications.

---

## 🔧 Backend Setup (Step-by-Step)

### Step 1: Navigate to Backend Directory
```powershell
cd backend
```
**✅ Validation:** You should see `backend` in your terminal path.

### Step 2: Copy Environment Example File
```powershell
copy env.example .env
```
**✅ Validation:** Verify the file was created:
```powershell
dir .env
```
**Expected:** Should show `.env` file exists.

**⚠️ If file doesn't exist:** Make sure you're in the `backend` directory and `env.example` exists.

### Step 3: Open and Edit .env File
Open `backend\.env` in your text editor (VS Code, Notepad++, etc.)

### Step 4: Fill in REQUIRED Environment Variables

Replace the placeholder values with your actual values:

```env
# ============================================
# REQUIRED - Backend will NOT start without these
# ============================================

# Server Port (default: 4000)
PORT=4000

# MongoDB Connection String
# Format: mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
# IMPORTANT: Must include database name (connect_mvp) before the ? mark
# If password has special characters (@, #, ?, &), URL-encode them:
#   @ → %40, # → %23, ? → %3F, & → %26, / → %2F
MONGO_URI=mongodb+srv://yourusername:yourpassword@yourcluster.mongodb.net/connect_mvp?retryWrites=true&w=majority

# JWT Secret Key (use a long random string for security)
# Generate one: https://randomkeygen.com/
JWT_SECRET=your-super-secret-jwt-key-change-this-to-something-random

# SMTP Email Settings (for sending approval emails)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password-here
FROM_EMAIL=your-email@gmail.com

# ============================================
# OPTIONAL - Has defaults, but recommended to set
# ============================================

# Frontend URL (where users access the app)
APP_URL=http://localhost:5173

# Admin Account Credentials (for seed script)
# These are used when you run: npm run seed
SEED_ADMIN_EMAIL=admin@ceo.com
SEED_ADMIN_PASSWORD=ChangeMe123!
```

**📝 Important Notes:**

1. **MONGO_URI:** 
   - Must include database name: `/connect_mvp` before the `?`
   - Get connection string from MongoDB Atlas → Connect → Connect your application
   - Replace `<password>` with your actual database user password
   - Replace `<username>` with your database username

2. **SMTP_PASS (Gmail):**
   - Cannot use your regular Gmail password
   - Must create an **App Password**: 
     - Go to Google Account → Security → 2-Step Verification → App passwords
     - Generate password for "Mail"
     - Use that 16-character password here

3. **JWT_SECRET:**
   - Use a long random string (at least 32 characters)
   - Never share this or commit it to Git

### Step 5: Verify All Required Variables Are Set
```powershell
# Check if .env file has content
type .env
```
**✅ Validation:** Verify you see all required variables with actual values (not placeholders).

**Required variables checklist:**
- [ ] PORT (or will default to 4000)
- [ ] MONGO_URI (MUST have value)
- [ ] JWT_SECRET (MUST have value)
- [ ] SMTP_HOST (MUST have value)
- [ ] SMTP_PORT (or will default to 587)
- [ ] SMTP_USER (MUST have value)
- [ ] SMTP_PASS (MUST have value)
- [ ] FROM_EMAIL (or will use SMTP_USER)

### Step 6: Install Backend Dependencies
```powershell
npm install
```
**⏳ Wait for completion:** This may take 1-3 minutes.

**✅ Validation:** Verify installation succeeded:
```powershell
dir node_modules
```
**Expected:** Should show `node_modules` folder exists and contains many folders.

**❌ If npm install fails:**
- Check your internet connection
- Try: `npm cache clean --force` then `npm install` again
- Make sure Node.js is installed correctly

### Step 7: Test MongoDB Connection
```powershell
npm run dev
```
**✅ Validation:** Look for these messages in the terminal:
```
Connecting to MongoDB...
✅ MongoDB connected successfully
API listening on port 4000
```

**❌ If you see MongoDB connection errors:**

1. **"Missing env var MONGO_URI"**
   - Check that `.env` file exists in `backend/` folder
   - Verify MONGO_URI is set (no typos)
   - Make sure there are no spaces around the `=` sign

2. **"MongoServerError: Authentication failed"**
   - Check username and password in MONGO_URI
   - Verify database user exists in MongoDB Atlas
   - Make sure password doesn't have unencoded special characters

3. **"MongoNetworkError" or "ECONNREFUSED"**
   - Check MongoDB Atlas Network Access:
     - Go to Atlas → Network Access → IP Access List
     - Add your IP address (or `0.0.0.0/0` for testing)
     - Wait 1-2 minutes for changes to apply
   - Verify MONGO_URI includes database name before `?`

4. **"MongoServerSelectionError"**
   - Check your internet connection
   - Verify cluster is running in MongoDB Atlas
   - Wait a few minutes and try again

**Once you see "API listening on port 4000":**
- ✅ Backend is running successfully!
- Press `Ctrl+C` to stop the server (we'll start it again later)

### Step 8: Create Admin User
In a **new terminal window** (keep backend running in first terminal), run:
```powershell
cd backend
npm run seed
```

**✅ Validation:** You should see one of these messages:
```
Connecting to MongoDB...
✅ MongoDB connected successfully
Admin created: admin@ceo.com password: ChangeMe123!
```

OR if admin already exists:
```
Admin already exists: admin@ceo.com
```

**❌ If seed script fails:**
- Make sure backend server is running (or MongoDB is accessible)
- Check that `.env` file exists
- Verify MONGO_URI is correct
- Check that SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD are set (or defaults will be used)

**📝 Note:** Default admin credentials (if not set in .env):
- Email: `admin@ceo.com`
- Password: `ChangeMe123!`

**⚠️ Security:** Change these defaults in production!

---

## 🎨 Frontend Setup (Step-by-Step)

### Step 1: Navigate to Frontend Directory
Open a **new terminal window** and run:
```powershell
cd frontend
```
**✅ Validation:** You should see `frontend` in your terminal path.

### Step 2: Copy Environment Example File
```powershell
copy env.example .env
```
**✅ Validation:** Verify the file was created:
```powershell
dir .env
```
**Expected:** Should show `.env` file exists.

### Step 3: Configure Frontend Environment (Optional but Recommended)
Open `frontend\.env` in your text editor.

The file should contain:
```env
# Frontend API URL
# This should match your backend server URL
# Default: http://localhost:4000/api (if not set)
VITE_API_URL=http://localhost:4000/api
```

**✅ Validation:** Verify VITE_API_URL matches your backend port (default: 4000).

**📝 Note:** If your backend runs on a different port, update this accordingly.

### Step 4: Install Frontend Dependencies
```powershell
npm install
```
**⏳ Wait for completion:** This may take 2-5 minutes (larger than backend).

**✅ Validation:** Verify installation succeeded:
```powershell
dir node_modules
```
**Expected:** Should show `node_modules` folder exists.

**❌ If npm install fails:**
- Check your internet connection
- Try: `npm cache clean --force` then `npm install` again
- Make sure Node.js version is 18+ (check with `node --version`)

### Step 5: Start Frontend Development Server
```powershell
npm run dev
```

**✅ Validation:** You should see output like:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**❌ If frontend won't start:**

1. **Port 5173 already in use:**
   - Close other applications using port 5173
   - Or change port: `npm run dev -- --port 3000`

2. **"Cannot find module" errors:**
   - Delete `node_modules` folder: `rmdir /s node_modules`
   - Delete `package-lock.json`: `del package-lock.json`
   - Run `npm install` again

3. **Build errors:**
   - Check that all dependencies installed correctly
   - Verify Node.js version: `node --version` (should be 18+)

**✅ Success:** Frontend is now running at `http://localhost:5173`

---

## ✅ Verification Steps

### 1. Backend Health Check
In a **new terminal**, run:
```powershell
# PowerShell
Invoke-WebRequest -Uri http://localhost:4000/api/health

# Or using curl (if installed)
curl http://localhost:4000/api/health
```

**✅ Expected Response:**
```json
{"status":"ok"}
```

**❌ If this fails:**
- Make sure backend is running (`npm run dev` in backend folder)
- Check that port 4000 is not blocked by firewall
- Verify backend started without errors

### 2. Frontend Accessibility
Open your browser and go to:
```
http://localhost:5173
```

**✅ Expected:** You should see the CEO Connect homepage with a "Connect with CEO" button.

**❌ If page doesn't load:**
- Check that frontend is running (`npm run dev` in frontend folder)
- Verify port 5173 is accessible
- Check browser console for errors (F12 → Console)

### 3. Test Form Submission
1. Click "Connect with CEO" button
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Reason: Testing the system
   - Preferred Date & Time: Select any future date/time
3. Click Submit

**✅ Expected:** Success message appears.

**❌ If form submission fails:**
- Check browser console (F12) for errors
- Verify backend is running on port 4000
- Check that `VITE_API_URL` in frontend/.env matches backend URL
- Verify backend CORS is allowing requests from frontend

### 4. Test Admin Login
1. Go to: `http://localhost:5173/admin/login`
2. Enter credentials:
   - Email: `admin@ceo.com` (or your SEED_ADMIN_EMAIL)
   - Password: `ChangeMe123!` (or your SEED_ADMIN_PASSWORD)
3. Click Login

**✅ Expected:** Redirected to admin dashboard showing connection requests.

**❌ If login fails:**
- Verify admin user was created (`npm run seed` in backend)
- Check credentials match what you set in `.env`
- Check browser console for errors
- Verify backend is running
- Check that JWT_SECRET is set in backend/.env

---

## 🎯 Quick Start Checklist

Copy and check off each step as you complete it:

### Prerequisites
- [ ] Node.js installed (v18+)
- [ ] npm installed
- [ ] Git installed
- [ ] MongoDB Atlas account created
- [ ] Ports 4000 and 5173 available

### Backend Setup
- [ ] Navigated to `backend/` folder
- [ ] Copied `env.example` to `.env`
- [ ] Filled in MONGO_URI (with database name)
- [ ] Filled in JWT_SECRET
- [ ] Filled in SMTP settings (SMTP_HOST, SMTP_USER, SMTP_PASS)
- [ ] Ran `npm install` (no errors)
- [ ] Ran `npm run dev` (saw "MongoDB connected successfully")
- [ ] Ran `npm run seed` (saw "Admin created" message)

### Frontend Setup
- [ ] Navigated to `frontend/` folder
- [ ] Copied `env.example` to `.env`
- [ ] Set VITE_API_URL (optional, has default)
- [ ] Ran `npm install` (no errors)
- [ ] Ran `npm run dev` (saw "Local: http://localhost:5173")

### Verification
- [ ] Backend health check returns `{"status":"ok"}`
- [ ] Frontend loads at http://localhost:5173
- [ ] Can submit connection request form
- [ ] Can login to admin dashboard
- [ ] Can see requests in admin dashboard

---

## 🛠️ Troubleshooting Common Errors

### Backend Errors

#### Error: "Missing env var MONGO_URI"
**Solution:**
1. Verify `.env` file exists in `backend/` folder
2. Check file name is exactly `.env` (not `.env.txt`)
3. Verify MONGO_URI line exists and has a value
4. Make sure there are no spaces: `MONGO_URI=value` (not `MONGO_URI = value`)
5. Restart the server after editing `.env`

#### Error: "MongoServerError: Authentication failed"
**Solution:**
1. Check username and password in MONGO_URI
2. Verify database user exists in MongoDB Atlas
3. If password has special characters, URL-encode them:
   - `@` → `%40`
   - `#` → `%23`
   - `?` → `%3F`
   - `&` → `%26`
   - `/` → `%2F`
4. Or change MongoDB password to use only letters/numbers

#### Error: "MongoNetworkError" or "ECONNREFUSED"
**Solution:**
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Add `0.0.0.0/0` (allows from anywhere) OR your current IP
4. Wait 1-2 minutes for changes to apply
5. Verify MONGO_URI includes database name: `/connect_mvp` before `?`

#### Error: "Missing env var JWT_SECRET"
**Solution:**
1. Add `JWT_SECRET=your-random-secret-key` to `backend/.env`
2. Use a long random string (32+ characters)
3. Restart the server

#### Error: "Missing env var SMTP_HOST" or SMTP errors
**Solution:**
1. Add all SMTP variables to `backend/.env`:
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=587`
   - `SMTP_USER=your-email@gmail.com`
   - `SMTP_PASS=your-app-password`
   - `FROM_EMAIL=your-email@gmail.com`
2. For Gmail, use App Password (not regular password)
3. Restart the server

### Frontend Errors

#### Error: "Failed to fetch" or Network Error
**Solution:**
1. Verify backend is running (`npm run dev` in backend folder)
2. Check `VITE_API_URL` in `frontend/.env` matches backend URL
3. Default should be: `VITE_API_URL=http://localhost:4000/api`
4. Check browser console (F12) for detailed error
5. Verify CORS is enabled in backend (should be by default)

#### Error: "Cannot find module" or Build Errors
**Solution:**
1. Delete `node_modules`: `rmdir /s node_modules`
2. Delete `package-lock.json`: `del package-lock.json`
3. Run `npm install` again
4. Verify Node.js version: `node --version` (should be 18+)

#### Error: Port 5173 already in use
**Solution:**
1. Find process using port: `netstat -ano | findstr :5173`
2. Kill the process or close the application
3. Or use different port: `npm run dev -- --port 3000`

### Admin Login Errors

#### Error: "Invalid credentials"
**Solution:**
1. Verify admin user exists: Run `npm run seed` in backend folder
2. Check credentials match `.env`:
   - `SEED_ADMIN_EMAIL` (default: `admin@ceo.com`)
   - `SEED_ADMIN_PASSWORD` (default: `ChangeMe123!`)
3. Check for typos in email/password
4. Verify backend is running

#### Error: "Unauthorized" or Token Errors
**Solution:**
1. Check that `JWT_SECRET` is set in `backend/.env`
2. Clear browser localStorage: F12 → Application → Local Storage → Clear
3. Try logging in again
4. Restart backend server

---

## 📝 Important Notes

1. **Never commit `.env` files** - They contain sensitive information
2. **Change default credentials** - Don't use `admin@ceo.com` / `ChangeMe123!` in production
3. **Use strong JWT_SECRET** - Generate a random 32+ character string
4. **Gmail App Passwords** - Required for SMTP, cannot use regular password
5. **MongoDB Database Name** - Must be included in MONGO_URI: `/connect_mvp`
6. **Port Conflicts** - Make sure ports 4000 and 5173 are free before starting

---

## 🚀 Running the Project

### Start Backend (Terminal 1)
```powershell
cd backend
npm run dev
```
**Keep this running** - Backend must be running for the app to work.

### Start Frontend (Terminal 2)
```powershell
cd frontend
npm run dev
```
**Keep this running** - Frontend must be running to access the app.

### Access the Application
- **User Interface:** http://localhost:5173
- **Admin Dashboard:** http://localhost:5173/admin/login
- **Backend API:** http://localhost:4000/api

---

## ✅ Success Indicators

You've successfully set up the project when:
- ✅ Backend shows: "MongoDB connected successfully" and "API listening on port 4000"
- ✅ Frontend shows: "Local: http://localhost:5173"
- ✅ You can access http://localhost:5173 in browser
- ✅ You can submit a connection request form
- ✅ You can login to admin dashboard
- ✅ You can see requests in admin dashboard

---

## 🆘 Still Having Issues?

1. **Check all prerequisites** - Node.js version, ports available
2. **Verify .env files exist** - Both `backend/.env` and `frontend/.env`
3. **Check all required variables** - Especially MONGO_URI, JWT_SECRET, SMTP settings
4. **Review error messages** - Copy exact error and search in this guide
5. **Restart everything** - Stop all servers, restart terminal, try again
6. **Check MongoDB Atlas** - Verify cluster is running, network access is configured

---

**🎉 Congratulations!** If you've completed all steps and verifications, your project is ready to use!

