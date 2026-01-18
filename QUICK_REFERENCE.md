# ⚡ Quick Reference - Deployment Commands

## 🔐 GitHub Setup (First Time)

```powershell
# Go to project folder
cd "c:\Users\Vansh\Downloads\My Folders\My Projects\My Workout Tracker"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/fitness-tracker.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## 🌐 MongoDB Atlas Setup

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string format:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/fitness-tracker?retryWrites=true&w=majority
   ```

## 🚀 Heroku Deployment

```powershell
# Login
heroku login

# Create app
heroku create your-app-name

# Set MongoDB connection
heroku config:set MONGO_URI="your_connection_string"

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Check config
heroku config
```

## 📝 Update Frontend API

**File:** `index.html` (line ~520)

```javascript
// Find this:
const API_BASE = 'http://localhost:5000';

// Change to:
const API_BASE = 'https://your-app-name.herokuapp.com';
```

Then push:
```powershell
git add index.html
git commit -m "Update API_BASE for production"
git push origin main
git push heroku main
```

## 📱 LinkedIn Post

Use template from `LINKEDIN_TEMPLATES.md` with:
- App URL: `https://your-app-name.herokuapp.com`
- GitHub: `https://github.com/YOUR_USERNAME/fitness-tracker`

## ✅ Testing Checklist

- [ ] Visit `https://your-app-name.herokuapp.com`
- [ ] Check for green indicator (top right)
- [ ] Log a weight entry
- [ ] Add a workout set
- [ ] Refresh page
- [ ] Data should still be there!

## 🆘 If Something Goes Wrong

```powershell
# Check Heroku logs
heroku logs --tail

# Verify environment variables
heroku config

# See app status
heroku ps

# Restart app
heroku ps:restart

# Check GitHub status
git status
git log
```

## 📋 Files Reference

| File | Purpose |
|------|---------|
| `index.html` | Frontend + all code |
| `server.js` | Backend + API |
| `package.json` | Dependencies |
| `.env` | Local config |
| `Procfile` | Heroku config |
| `.gitignore` | Git config |
| `README.md` | Setup guide |
| `DEPLOY_HEROKU.md` | Detailed steps |
| `LINKEDIN_TEMPLATES.md` | Post templates |

## 🎯 30-Second Deployment Summary

1. Create GitHub repo
2. Push code: `git push -u origin main`
3. Create Heroku account
4. Create MongoDB Atlas cluster
5. Deploy: `heroku create your-app-name`
6. Set DB: `heroku config:set MONGO_URI="..."`
7. Push: `git push heroku main`
8. Update API_BASE in index.html
9. Push again
10. Test at `https://your-app-name.herokuapp.com`
11. Share on LinkedIn! 🚀

---

**Need help? Read DEPLOY_HEROKU.md for detailed instructions.**
