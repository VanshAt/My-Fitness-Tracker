# 💪 Fitness Tracker - PPL Workout App (Full Stack)

A real-time fitness tracking web app with a full backend, database, and mobile-responsive frontend.

## 📋 Features

- **Auto-Day Detection**: Automatically highlights the correct workout (Push, Pull, Legs) based on the current day
- **Real-Time Persistence**: Every change is instantly saved to MongoDB
- **Live Weight Tracking**: Track daily weight with a 7-day history
- **Workout Logger**: Log sets, reps, and mark exercises as done
- **Nutrition Checklist**: Daily checklist with 24-hour auto-reset
- **Offline Fallback**: Works with localStorage if the server is unavailable
- **Mobile-Responsive**: Optimized for desktop, tablet, and phone
- **Dark Mode**: High-contrast interface for gym use

## 🏗️ Architecture

```
fitness-tracker/
├── index.html          # Frontend (HTML/CSS/JS)
├── server.js           # Node.js/Express backend
├── package.json        # Dependencies
├── .env                # Environment variables
└── README.md           # This file
```

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local or Atlas Cloud) - [Download Local](https://www.mongodb.com/try/download/community) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### Step 1: Install Node.js

1. Download and install Node.js from https://nodejs.org/
2. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

### Step 2: Set Up MongoDB

#### Option A: Local MongoDB (Windows)
1. Download MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Run the installer and follow the setup wizard
3. MongoDB will run on `mongodb://localhost:27017` by default

#### Option B: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` file with your connection string:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fitness-tracker
   ```

### Step 3: Install Dependencies

1. Open PowerShell in the project directory
2. Run:
   ```powershell
   npm install
   ```

### Step 4: Run the Application

#### Start the Backend Server
```powershell
npm start
```

You should see:
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
```

#### Open the Frontend
1. Open your browser and go to: `http://localhost:5000`
2. The app will load and automatically connect to the backend

## 📱 How to Use

### Daily Workout
- The app automatically detects your current day
- Log exercises with weight and reps
- Mark sets as done with the checkbox
- Add as many sets as needed

### Weight Tracking
- Enter your daily weight
- View the last 7 days of weight history
- Data is automatically saved

### Nutrition
- Check off your daily nutrition items
- Auto-resets at midnight
- Click "Clear All" to manually reset

## 🔧 Development

### For Development with Auto-Reload
```powershell
npm install -g nodemon
npm run dev
```

### API Endpoints

**Workouts:**
- `GET /api/workouts/:userId/:day` - Get today's workout
- `POST /api/workouts/:userId/:day` - Save workout

**Nutrition:**
- `GET /api/nutrition/:userId` - Get today's nutrition
- `POST /api/nutrition/:userId` - Save nutrition
- `POST /api/nutrition/:userId/clear` - Clear nutrition

**Weight:**
- `GET /api/weight/:userId` - Get weight history
- `POST /api/weight/:userId` - Log weight

## 🔌 Connection Status

- **Green dot**: Connected to MongoDB and backend
- **Red dot**: Using localStorage (offline fallback)

## 📦 Project Structure

### Frontend (index.html)
- Mobile-responsive design
- Auto-sync with backend every 30 seconds
- Fallback to localStorage if backend unavailable
- Real-time UI updates

### Backend (server.js)
- Express.js server
- MongoDB integration with Mongoose
- RESTful API endpoints
- CORS enabled for cross-origin requests
- Data validation and persistence

## 🗄️ Database Schema

### Workout Document
```json
{
  "userId": "user_1234",
  "date": "2026-01-18",
  "day": "push",
  "exercises": [
    {
      "name": "Bench Press",
      "sets": [
        {"weight": 80, "reps": 8, "done": true}
      ]
    }
  ]
}
```

### Nutrition Document
```json
{
  "userId": "user_1234",
  "date": "2026-01-18",
  "checklist": [true, false, true, true]
}
```

### Weight Document
```json
{
  "userId": "user_1234",
  "date": "2026-01-18",
  "weight": 53.2
}
```

## 🐛 Troubleshooting

### "MongoDB Connection Error"
- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify MongoDB service is active

### "Cannot connect to server"
- Ensure the backend is running (`npm start`)
- Check if port 5000 is already in use
- Firewall may be blocking localhost connections

### Data not saving
- Check browser console for errors (F12)
- Verify backend is running and connected to MongoDB
- App will fallback to localStorage if backend is unavailable

## 📝 Environment Variables

Edit `.env` file:
```
MONGO_URI=mongodb://localhost:27017/fitness-tracker
PORT=5000
```

## 🚀 Deployment

### Deploy to Heroku
1. Install Heroku CLI
2. Create a Heroku account
3. In project directory:
   ```powershell
   heroku login
   heroku create your-app-name
   heroku config:set MONGO_URI=your_mongodb_atlas_url
   git push heroku main
   ```

### Deploy to Vercel + MongoDB Atlas
1. Use MongoDB Atlas for database (no local installation needed)
2. Deploy backend to a service (Heroku, Railway, Render)
3. Deploy frontend to Vercel
4. Update API_BASE URL in frontend

## 💡 Tips

- Use MongoDB Atlas for easy cloud deployment
- Mobile app works best in portrait mode
- All data is stored per user (unique ID generated on first visit)
- Check green connection indicator for backend status

## 📧 Support

For issues or questions, check the console (F12 in browser) for error messages.

## 📄 License

MIT
