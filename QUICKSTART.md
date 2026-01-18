# 🚀 Quick Start Guide (Windows)

## 1️⃣ Install Node.js
- Download from: https://nodejs.org/
- Run the installer and follow the prompts
- Restart your computer

## 2️⃣ Install MongoDB

### Option A: Local MongoDB
1. Download from: https://www.mongodb.com/try/download/community
2. Run installer, choose "Complete" setup
3. MongoDB will run automatically in the background

### Option B: MongoDB Atlas (Cloud - Recommended for Beginners)
1. Visit: https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a cluster (free tier)
4. Click "Connect" → Copy your connection string
5. Edit `.env` file and paste the string

## 3️⃣ Install Dependencies

Open PowerShell in the project folder and run:
```powershell
npm install
```

This will install all required packages.

## 4️⃣ Start the Server

In PowerShell, run:
```powershell
npm start
```

You should see:
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
```

## 5️⃣ Open the App

Open your browser and visit:
```
http://localhost:5000
```

## ✅ You're Done!

Your fitness tracker is now running with a full backend and database!

---

## 🆘 If Something Goes Wrong

### "npm: The term 'npm' is not recognized"
- Node.js not installed correctly
- Restart your computer after installing Node.js

### "MongoDB Connection Error"
- If using local MongoDB: Ensure MongoDB service is running (check Services in Windows)
- If using Atlas: Check your connection string in `.env`

### "Port 5000 already in use"
- Change PORT in `.env` to a different number (e.g., 5001, 5002)
- Then restart the server

### "Cannot find module 'express'"
- Run `npm install` again

## 📚 Next Steps

- Customize exercises in `server.js` → `getDefaultExercises()` function
- Add more features (social, progress charts, etc.)
- Deploy to the cloud (Heroku, Railway, Render)

Enjoy your fitness tracking! 💪
