# 👤 Admin Account Setup Guide

## Complete Steps to Create Admin Email & Password

### Method 1: Using Seed Script (Recommended - Easiest)

#### Step 1: Open your `backend/.env` file
Navigate to: `C:\Users\vruti\Documents\cursor_slot\backend\.env`

#### Step 2: Add Admin Credentials (Optional)
You can add these lines to your `.env` file to customize the admin account:

```env
SEED_ADMIN_EMAIL=admin@ceo.com
SEED_ADMIN_PASSWORD=YourSecurePassword123!
```

**OR** skip this step - the script will use defaults:
- Email: `admin@ceo.com`
- Password: `ChangeMe123!`

#### Step 3: Run the Seed Script
Open a terminal in the `backend` folder and run:

```powershell
cd C:\Users\vruti\Documents\cursor_slot\backend
npm run seed
```

#### Step 4: Check the Output
You should see:
```
Connecting to MongoDB...
✅ MongoDB connected successfully
Admin created: admin@ceo.com password: YourSecurePassword123!
```

**OR** if admin already exists:
```
Admin already exists: admin@ceo.com
```

---

### Method 2: Manual Setup (If you want to use a different email)

#### Step 1: Edit `backend/.env`
Add or update these lines:
```env
SEED_ADMIN_EMAIL=your-email@example.com
SEED_ADMIN_PASSWORD=YourStrongPassword123!
```

**Important:** Choose a strong password with:
- At least 8 characters
- Mix of uppercase, lowercase, numbers, and symbols
- Example: `CEO@2024!Secure`

#### Step 2: Run Seed Script
```powershell
cd backend
npm run seed
```

---

## 🔐 Login to Admin Dashboard

### Step 1: Start Frontend (if not running)
```powershell
cd C:\Users\vruti\Documents\cursor_slot\frontend
npm run dev
```

### Step 2: Open Admin Login Page
Go to: `http://localhost:5173/admin/login`

### Step 3: Enter Credentials
- **Email:** The email you set in `SEED_ADMIN_EMAIL` (or `admin@ceo.com` by default)
- **Password:** The password you set in `SEED_ADMIN_PASSWORD` (or `ChangeMe123!` by default)

### Step 4: Click "Login"
You'll be redirected to the admin dashboard where you can:
- View all connection requests
- Approve/Reject requests
- Send custom messages via email

---

## 📝 Example `.env` Configuration

Here's a complete example of what your `backend/.env` should look like:

```env
PORT=4000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/connect_mvp?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here

# Admin Account (for seed script)
SEED_ADMIN_EMAIL=ceo@yourcompany.com
SEED_ADMIN_PASSWORD=CEO@Secure2024!

# Email Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=your-email@gmail.com
APP_URL=http://localhost:5173
```

---

## 🔄 Reset/Change Admin Password

### Option 1: Delete and Recreate
1. Go to MongoDB Atlas
2. Find the `users` collection in your database
3. Delete the admin user document
4. Run `npm run seed` again with new credentials

### Option 2: Update in Database
1. Connect to MongoDB (via Atlas or MongoDB Compass)
2. Find the user with `role: "admin"`
3. Update the `passwordHash` field (you'll need to hash the new password)

**Easier:** Just delete the admin user and run the seed script again!

---

## ⚠️ Important Security Notes

1. **Never commit `.env` to Git** - It contains sensitive passwords
2. **Use strong passwords** - Especially for production
3. **Change default credentials** - Don't use `admin@ceo.com` / `ChangeMe123!` in production
4. **Keep JWT_SECRET secure** - This is used to sign authentication tokens

---

## ✅ Quick Checklist

- [ ] Backend `.env` file exists
- [ ] `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` set (optional)
- [ ] MongoDB is connected and running
- [ ] Run `npm run seed` in backend folder
- [ ] See "Admin created" message
- [ ] Frontend is running
- [ ] Can login at `http://localhost:5173/admin/login`

---

## 🆘 Troubleshooting

### "Admin already exists" message?
- The admin user is already in the database
- Use the existing credentials to login
- Or delete the user from MongoDB and run seed again

### Can't login after seeding?
- Double-check email and password match what you set
- Check browser console for errors
- Verify backend is running on port 4000
- Check that JWT_SECRET is set in `.env`

### Seed script fails?
- Make sure MongoDB is connected (backend should be running)
- Check that `.env` file exists in `backend/` folder
- Verify MONGO_URI is correct

---

**That's it!** You now have an admin account to manage CEO connection requests. 🎉

