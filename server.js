const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// Session configuration
app.use(session({
    secret: 'smart-classroom-scheduler-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// Helper function to read JSON data
function readJSONData(filename) {
    try {
        const filePath = path.join(__dirname, 'data', filename);
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error(`Error reading ${filename}:`, error);
        return [];
    }
}

// Helper function to write JSON data
function writeJSONData(filename, data) {
    try {
        const filePath = path.join(__dirname, 'data', filename);
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`Error writing ${filename}:`, error);
        return false;
    }
}

// Authentication middleware
function requireAuth(req, res, next) {
    if (req.session && req.session.authenticated) {
        next();
    } else {
        res.redirect('/login');
    }
}

// Routes
app.get('/', (req, res) => {
    if (req.session && req.session.authenticated) {
        res.redirect('/dashboard');
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Simple authentication (in production, use proper authentication)
    if (username === 'admin' && password === 'admin123') {
        req.session.authenticated = true;
        req.session.username = username;
        res.redirect('/dashboard');
    } else {
        res.render('login', { error: 'Invalid credentials' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

app.get('/dashboard', requireAuth, (req, res) => {
    res.render('dashboard', { username: req.session.username });
});

// Data management routes
app.get('/classrooms', requireAuth, (req, res) => {
    const classrooms = readJSONData('classrooms.json');
    res.render('classrooms', { classrooms });
});

app.post('/classrooms', requireAuth, (req, res) => {
    const classrooms = readJSONData('classrooms.json');
    const newClassroom = {
        id: Date.now().toString(),
        name: req.body.name,
        capacity: parseInt(req.body.capacity),
        type: req.body.type,
        equipment: req.body.equipment.split(',').map(e => e.trim())
    };
    classrooms.push(newClassroom);
    writeJSONData('classrooms.json', classrooms);
    res.redirect('/classrooms');
});

app.get('/faculty', requireAuth, (req, res) => {
    const faculty = readJSONData('faculty.json');
    res.render('faculty', { faculty });
});

app.post('/faculty', requireAuth, (req, res) => {
    const faculty = readJSONData('faculty.json');
    const newFaculty = {
        id: Date.now().toString(),
        name: req.body.name,
        email: req.body.email,
        subjects: req.body.subjects.split(',').map(s => s.trim()),
        maxHoursPerDay: parseInt(req.body.maxHoursPerDay),
        availableDays: req.body.availableDays || []
    };
    faculty.push(newFaculty);
    writeJSONData('faculty.json', faculty);
    res.redirect('/faculty');
});

app.get('/subjects', requireAuth, (req, res) => {
    const subjects = readJSONData('subjects.json');
    res.render('subjects', { subjects });
});

app.post('/subjects', requireAuth, (req, res) => {
    const subjects = readJSONData('subjects.json');
    const newSubject = {
        id: Date.now().toString(),
        name: req.body.name,
        code: req.body.code,
        hoursPerWeek: parseInt(req.body.hoursPerWeek),
        type: req.body.type,
        requiredEquipment: req.body.requiredEquipment.split(',').map(e => e.trim())
    };
    subjects.push(newSubject);
    writeJSONData('subjects.json', subjects);
    res.redirect('/subjects');
});

app.get('/batches', requireAuth, (req, res) => {
    const batches = readJSONData('batches.json');
    const subjects = readJSONData('subjects.json');
    res.render('batches', { batches, subjects });
});

app.post('/batches', requireAuth, (req, res) => {
    const batches = readJSONData('batches.json');
    const newBatch = {
        id: Date.now().toString(),
        name: req.body.name,
        year: req.body.year,
        semester: req.body.semester,
        studentCount: parseInt(req.body.studentCount),
        subjects: req.body.subjects || []
    };
    batches.push(newBatch);
    writeJSONData('batches.json', batches);
    res.redirect('/batches');
});

app.get('/generate-timetable', requireAuth, (req, res) => {
    const classrooms = readJSONData('classrooms.json');
    const faculty = readJSONData('faculty.json');
    const subjects = readJSONData('subjects.json');
    const batches = readJSONData('batches.json');
    
    res.render('generate-timetable', { 
        classrooms, 
        faculty, 
        subjects, 
        batches 
    });
});

app.post('/generate-timetable', requireAuth, (req, res) => {
    console.log('Received body:', req.body);
    const { selectedBatch, maxClassesPerDay } = req.body || {};
    
    // Validate input
    if (!selectedBatch || !maxClassesPerDay) {
        console.log('Missing parameters - selectedBatch:', selectedBatch, 'maxClassesPerDay:', maxClassesPerDay);
        return res.json({ error: 'Missing required parameters: selectedBatch and maxClassesPerDay' });
    }
    
    // Get all required data
    const classrooms = readJSONData('classrooms.json');
    const faculty = readJSONData('faculty.json');
    const subjects = readJSONData('subjects.json');
    const batches = readJSONData('batches.json');
    
    // Validate that we have the necessary data
    if (classrooms.length === 0) {
        return res.json({ error: 'No classrooms available. Please add classrooms first.' });
    }
    if (faculty.length === 0) {
        return res.json({ error: 'No faculty members available. Please add faculty first.' });
    }
    if (subjects.length === 0) {
        return res.json({ error: 'No subjects available. Please add subjects first.' });
    }
    
    // Find selected batch
    const batch = batches.find(b => b.id === selectedBatch);
    if (!batch) {
        return res.json({ error: 'Batch not found' });
    }
    
    // Generate timetable
    const timetable = generateTimetable(batch, classrooms, faculty, subjects, parseInt(maxClassesPerDay));
    
    // Save generated timetable
    const timetables = readJSONData('timetables.json');
    const newTimetable = {
        id: Date.now().toString(),
        batchId: selectedBatch,
        batchName: batch.name,
        generatedAt: new Date().toISOString(),
        schedule: timetable
    };
    timetables.push(newTimetable);
    writeJSONData('timetables.json', timetables);
    
    res.json({ success: true, timetable: newTimetable });
});

app.get('/view-timetables', requireAuth, (req, res) => {
    const timetables = readJSONData('timetables.json');
    res.render('view-timetables', { timetables });
});

// Simple timetable generation algorithm
function generateTimetable(batch, classrooms, faculty, subjects, maxClassesPerDay) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = ['09:00-10:00', '10:00-11:00', '11:30-12:30', '12:30-13:30', '14:30-15:30', '15:30-16:30'];
    const schedule = {};
    
    // Initialize schedule
    days.forEach(day => {
        schedule[day] = {};
        timeSlots.forEach(slot => {
            schedule[day][slot] = null;
        });
    });
    
    // Get subjects for this batch
    const batchSubjects = subjects.filter(subject => batch.subjects.includes(subject.id));
    
    // Simple scheduling logic
    let currentSlot = 0;
    let currentDay = 0;
    let classesScheduledToday = 0;
    
    batchSubjects.forEach(subject => {
        for (let week = 0; week < subject.hoursPerWeek; week++) {
            if (classesScheduledToday >= maxClassesPerDay) {
                currentDay = (currentDay + 1) % days.length;
                currentSlot = 0;
                classesScheduledToday = 0;
            }
            
            if (currentSlot >= timeSlots.length) {
                currentDay = (currentDay + 1) % days.length;
                currentSlot = 0;
                classesScheduledToday = 0;
            }
            
            const day = days[currentDay];
            const slot = timeSlots[currentSlot];
            
            // Find available faculty
            const availableFaculty = faculty.find(f => f.subjects.includes(subject.name));
            
            // Find available classroom
            const availableClassroom = classrooms.find(c => c.capacity >= batch.studentCount);
            
            if (availableFaculty && availableClassroom && !schedule[day][slot]) {
                schedule[day][slot] = {
                    subject: subject.name,
                    faculty: availableFaculty.name,
                    classroom: availableClassroom.name,
                    batch: batch.name
                };
                
                currentSlot++;
                classesScheduledToday++;
            }
        }
    });
    
    return schedule;
}

app.listen(PORT, () => {
    console.log(`Smart Classroom Scheduler running on http://localhost:${PORT}`);
});