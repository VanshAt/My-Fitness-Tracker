const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fitness-tracker';

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.log('❌ MongoDB Connection Error:', err));

// Schemas
const workoutSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    date: { type: String, required: true },
    day: { type: String, required: true },
    exercises: [{
        name: String,
        sets: [{
            weight: Number,
            reps: Number,
            done: Boolean
        }]
    }],
    createdAt: { type: Date, default: Date.now }
});

const nutritionSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    date: { type: String, required: true },
    checklist: [Boolean],
    createdAt: { type: Date, default: Date.now }
});

const weightSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    date: { type: String, required: true },
    weight: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Workout = mongoose.model('Workout', workoutSchema);
const Nutrition = mongoose.model('Nutrition', nutritionSchema);
const Weight = mongoose.model('Weight', weightSchema);

// Routes

// Get or Create User Session
app.post('/api/user/init', async (req, res) => {
    const userId = req.body.userId || Date.now().toString();
    res.json({ userId });
});

// Workout Routes
app.get('/api/workouts/:userId/:day', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        let workout = await Workout.findOne({
            userId: req.params.userId,
            date: today,
            day: req.params.day
        });

        if (!workout) {
            workout = new Workout({
                userId: req.params.userId,
                date: today,
                day: req.params.day,
                exercises: getDefaultExercises(req.params.day)
            });
            await workout.save();
        }

        res.json(workout);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/workouts/:userId/:day', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        let workout = await Workout.findOne({
            userId: req.params.userId,
            date: today,
            day: req.params.day
        });

        if (!workout) {
            workout = new Workout({
                userId: req.params.userId,
                date: today,
                day: req.params.day,
                exercises: req.body.exercises
            });
        } else {
            workout.exercises = req.body.exercises;
        }

        await workout.save();
        res.json(workout);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Nutrition Routes
app.get('/api/nutrition/:userId', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        let nutrition = await Nutrition.findOne({
            userId: req.params.userId,
            date: today
        });

        if (!nutrition) {
            nutrition = new Nutrition({
                userId: req.params.userId,
                date: today,
                checklist: [false, false, false]
            });
            await nutrition.save();
        }

        res.json(nutrition);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/nutrition/:userId', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        let nutrition = await Nutrition.findOne({
            userId: req.params.userId,
            date: today
        });

        if (!nutrition) {
            nutrition = new Nutrition({
                userId: req.params.userId,
                date: today,
                checklist: req.body.checklist
            });
        } else {
            nutrition.checklist = req.body.checklist;
        }

        await nutrition.save();
        res.json(nutrition);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/nutrition/:userId/clear', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        let nutrition = await Nutrition.findOne({
            userId: req.params.userId,
            date: today
        });

        if (nutrition) {
            nutrition.checklist = [false, false, false];
            await nutrition.save();
        }

        res.json(nutrition);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Weight Routes
app.get('/api/weight/:userId', async (req, res) => {
    try {
        const weights = await Weight.find({ userId: req.params.userId })
            .sort({ date: -1 })
            .limit(7);

        res.json(weights);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/weight/:userId', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        
        // Check if weight for today already exists
        let weight = await Weight.findOne({
            userId: req.params.userId,
            date: today
        });

        if (weight) {
            weight.weight = req.body.weight;
        } else {
            weight = new Weight({
                userId: req.params.userId,
                date: today,
                weight: req.body.weight
            });
        }

        await weight.save();
        res.json(weight);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Helper function
function getDefaultExercises(day) {
    const exercises = {
        push: [
            { name: 'Bench Press', sets: [] },
            { name: 'Overhead Press', sets: [] },
            { name: 'Lateral Raises', sets: [] },
            { name: 'Tricep Dips', sets: [] }
        ],
        pull: [
            { name: 'Pull-ups', sets: [] },
            { name: 'Seated Rows', sets: [] },
            { name: 'Face Pulls', sets: [] },
            { name: 'Bicep Curls', sets: [] }
        ],
        legs: [
            { name: 'Squats', sets: [] },
            { name: 'Leg Press', sets: [] },
            { name: 'Romanian Deadlift', sets: [] },
            { name: 'Calf Raises', sets: [] }
        ]
    };

    return exercises[day] || [];
}

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
