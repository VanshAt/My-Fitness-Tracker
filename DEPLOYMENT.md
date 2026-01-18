# 🚀 Deployment Guide - Fitness Tracker

Choose one of the following deployment options:

## Option 1: Heroku (Recommended - Easiest)

### Prerequisites:
- GitHub account
- Heroku account (free at https://www.heroku.com)
- Heroku CLI (https://devcenter.heroku.com/articles/heroku-cli)
- MongoDB Atlas account (free at https://www.mongodb.com/cloud/atlas)

### Steps:

1. **Set up MongoDB Atlas (Cloud Database)**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create free account
   - Create a cluster
   - Click "Connect" → "Drivers"
   - Copy connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/fitness-tracker`)

2. **Push to GitHub**
   ```powershell
   cd "c:\Users\Vansh\Downloads\My Folders\My Projects\My Workout Tracker"
   git init
   git add .
   git commit -m "Initial commit: Fitness Tracker App"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/fitness-tracker.git
   git push -u origin main
   ```

3. **Deploy to Heroku**
   ```powershell
   heroku login
   heroku create your-app-name
   heroku config:set MONGO_URI="your_mongodb_atlas_connection_string"
   git push heroku main
   ```

4. **Access Your App**
   - Backend: `https://your-app-name.herokuapp.com`
   - Update frontend API_BASE in index.html to point to your Heroku URL

---

## Option 2: Railway (Alternative)

### Steps:

1. Go to https://railway.app
2. Sign up with GitHub
3. Connect your GitHub repo
4. Add MongoDB plugin
5. Deploy automatically

---

## Option 3: Render (Alternative)

### Steps:

1. Go to https://render.com
2. Sign up with GitHub
3. Create new Web Service from GitHub
4. Set environment variables
5. Deploy

---

## 📱 Update Frontend for Production

After deployment, update `index.html`:

```javascript
// Change this line from:
const API_BASE = 'http://localhost:5000';

// To:
const API_BASE = 'https://your-deployed-url.herokuapp.com';
```

---

## ✅ Verification Checklist

- [ ] GitHub repo created and code pushed
- [ ] MongoDB Atlas set up
- [ ] App deployed to Heroku/Railway/Render
- [ ] Backend URL working
- [ ] Frontend can connect to backend
- [ ] Green connection indicator shows in app
- [ ] Test adding a workout/weight entry
- [ ] Data persists after refresh

---

## 📧 After Deployment

Share your live app:
- **Link format**: `https://your-deployed-url.herokuapp.com`
- Post on LinkedIn with screenshots
- Share GitHub repo link

---

## 🆘 Troubleshooting

**App not starting:**
- Check logs: `heroku logs --tail`
- Verify MONGO_URI is correct

**Connection refused:**
- Ensure MongoDB Atlas is accessible
- Check firewall rules in MongoDB Atlas

**Frontend can't connect:**
- Update API_BASE in index.html to your deployed URL
- Ensure backend URL is publicly accessible

---

## 💡 Pro Tips

1. Set up auto-deploys from GitHub
2. Use environment variables for secrets
3. Monitor app performance on hosting platform
4. Keep MongoDB Atlas credentials safe in .env
