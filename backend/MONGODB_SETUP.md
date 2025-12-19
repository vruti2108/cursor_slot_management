# MongoDB Atlas Connection Setup Guide

## Common Connection Errors & Fixes

### 1. **Missing Database Name in URI**
Your MONGO_URI must include the database name before the query string.

❌ **WRONG:**
```
mongodb+srv://user:pass@cluster.mongodb.net/?appName=something
```

✅ **CORRECT:**
```
mongodb+srv://user:pass@cluster.mongodb.net/connect_mvp?retryWrites=true&w=majority
```

### 2. **Password with Special Characters**
If your password contains special characters like `@`, `#`, `?`, `&`, etc., you must URL-encode them:
- `@` → `%40`
- `#` → `%23`
- `?` → `%3F`
- `&` → `%26`
- `/` → `%2F`

Or change your Atlas password to only use letters, numbers, and basic symbols.

### 3. **Network Access (IP Whitelist)**
In MongoDB Atlas:
1. Go to **Network Access** → **IP Access List**
2. Click **Add IP Address**
3. Either:
   - Add your current IP address, OR
   - For testing: Add `0.0.0.0/0` (allows from anywhere - less secure but works)
4. Wait 1-2 minutes for changes to propagate

### 4. **Database User Permissions**
In Atlas **Database Access**:
- Ensure your user has **"Read and write to any database"** permission
- Or at minimum, access to the `connect_mvp` database

### 5. **Complete .env Example**
```env
PORT=4000
MONGO_URI=mongodb+srv://yourusername:yourpassword@potenzcluster.ioylkub.mongodb.net/connect_mvp?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=your-email@gmail.com
APP_URL=http://localhost:5173
```

### 6. **Test Connection**
After updating `.env`, restart the server:
```bash
npm run dev
```

You should see:
```
Connecting to MongoDB...
✅ MongoDB connected successfully
API listening on port 4000
```

If you still see errors, check:
- The exact error message (copy it)
- That your `.env` file is in the `backend/` folder
- That there are no extra spaces or quotes around the MONGO_URI value

