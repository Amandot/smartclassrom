const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Session configuration
app.use(
  session({
    secret: "smart-classroom-scheduler-secret",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  }),
);

// Helper function to read JSON data
function readJSONData(filename) {
  try {
    // First check memory store (for Vercel compatibility)
    if (global.memoryStore && global.memoryStore[filename]) {
      return global.memoryStore[filename];
    }
    
    // Then try to read from file system (works locally)
    const filePath = path.join(__dirname, "data", filename);
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf8");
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
    // In Vercel, we can't write to filesystem
    // For demo purposes, we'll just log the data
    // In production, you'd want to use a database
    console.log(`Would write to ${filename}:`, JSON.stringify(data, null, 2));
    
    // For now, we'll store in memory (will reset on each function call)
    // This is just for demo - use a proper database in production
    if (!global.memoryStore) {
      global.memoryStore = {};
    }
    global.memoryStore[filename] = data;
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    return false;
  }
}

// Initialize demo data for Vercel deployment
function initializeDemoData() {
  if (!global.memoryStore) {
    global.memoryStore = {};
  }
  
  // Initialize with some demo data if empty
  if (!global.memoryStore['classrooms.json']) {
    global.memoryStore['classrooms.json'] = [
      {
        id: "1",
        name: "Room 101",
        capacity: 30,
        type: "Lecture Hall",
        equipment: ["Projector", "Whiteboard", "Audio System"]
      },
      {
        id: "2", 
        name: "Lab 201",
        capacity: 25,
        type: "Computer Lab",
        equipment: ["Computers", "Projector", "Network"]
      }
    ];
  }
  
  if (!global.memoryStore['faculty.json']) {
    global.memoryStore['faculty.json'] = [
      {
        id: "1",
        name: "Dr. John Smith",
        email: "john.smith@university.edu",
        subjects: ["Mathematics", "Statistics"],
        maxHoursPerDay: 6,
        availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        isSubstitute: true,
        substituteSubjects: ["Mathematics"],
        substitutePriority: 1,
        maxSubstituteHours: 4
      }
    ];
  }
  
  if (!global.memoryStore['subjects.json']) {
    global.memoryStore['subjects.json'] = [
      {
        id: "1",
        name: "Mathematics",
        code: "MATH101",
        hoursPerWeek: 4,
        type: "Core",
        requiredEquipment: ["Whiteboard", "Projector"]
      }
    ];
  }
  
  if (!global.memoryStore['batches.json']) {
    global.memoryStore['batches.json'] = [
      {
        id: "1",
        name: "CS-2024-A",
        year: "2024",
        semester: "1",
        studentCount: 30,
        subjects: ["1"]
      }
    ];
  }
  
  if (!global.memoryStore['timetables.json']) {
    global.memoryStore['timetables.json'] = [];
  }
  
  if (!global.memoryStore['absences.json']) {
    global.memoryStore['absences.json'] = [];
  }
}

// Initialize demo data for Vercel
initializeDemoData();

// Authentication middleware
function requireAuth(req, res, next) {
  if (req.session && req.session.authenticated) {
    next();
  } else {
    res.redirect("/login");
  }
}

// Health check route
app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development"
  });
});

// Debug route to check data
app.get("/api/debug", (req, res) => {
  res.json({
    memoryStore: global.memoryStore || {},
    classrooms: readJSONData("classrooms.json"),
    faculty: readJSONData("faculty.json")
  });
});

// Routes
app.get("/", (req, res) => {
  try {
    if (req.session && req.session.authenticated) {
      res.redirect("/dashboard");
    } else {
      res.redirect("/login");
    }
  } catch (error) {
    console.error("Error in root route:", error);
    res.status(500).json({ error: "Internal server error", details: error.message });
  }
});

app.get("/login", (req, res) => {
  res.render("login", { error: null });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Simple authentication (in production, use proper authentication)
  if (username === "admin" && password === "admin123") {
    req.session.authenticated = true;
    req.session.username = username;
    res.redirect("/dashboard");
  } else {
    res.render("login", { error: "Invalid credentials" });
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

app.get("/dashboard", requireAuth, (req, res) => {
  const classrooms = readJSONData("classrooms.json");
  const faculty = readJSONData("faculty.json");
  const subjects = readJSONData("subjects.json");
  const batches = readJSONData("batches.json");
  const timetables = readJSONData("timetables.json");
  const absences = readJSONData("absences.json");

  // Calculate dashboard statistics
  const stats = {
    totalClassrooms: classrooms.length,
    totalFaculty: faculty.length,
    totalSubjects: subjects.length,
    totalBatches: batches.length,
    totalTimetables: timetables.length,
    totalAbsences: absences.length,
    pendingAbsences: absences.filter((a) => a.status === "pending").length,
    substitutedAbsences: absences.filter((a) => a.status === "substituted")
      .length,
    availableSubstitutes: faculty.filter((f) => f.isSubstitute).length,
    todayAbsences: absences.filter(
      (a) => a.date === new Date().toISOString().split("T")[0],
    ).length,
  };

  res.render("dashboard", {
    username: req.session.username,
    stats,
    absences: absences.slice(-5), // Recent 5 absences
    faculty,
    classrooms,
    subjects,
    batches,
  });
});

// Data management routes
app.get("/classrooms", requireAuth, (req, res) => {
  const classrooms = readJSONData("classrooms.json");
  res.render("classrooms", { classrooms });
});

app.post("/classrooms", requireAuth, (req, res) => {
  const classrooms = readJSONData("classrooms.json");
  const newClassroom = {
    id: Date.now().toString(),
    name: req.body.name,
    capacity: parseInt(req.body.capacity),
    type: req.body.type,
    equipment: req.body.equipment.split(",").map((e) => e.trim()),
  };
  classrooms.push(newClassroom);
  writeJSONData("classrooms.json", classrooms);
  res.redirect("/classrooms");
});

app.get("/faculty", requireAuth, (req, res) => {
  const faculty = readJSONData("faculty.json");
  res.render("faculty", { faculty });
});

app.post("/faculty", requireAuth, (req, res) => {
  const faculty = readJSONData("faculty.json");
  const newFaculty = {
    id: Date.now().toString(),
    name: req.body.name,
    email: req.body.email,
    subjects: req.body.subjects.split(",").map((s) => s.trim()),
    maxHoursPerDay: parseInt(req.body.maxHoursPerDay),
    availableDays: req.body.availableDays || [],
  };
  faculty.push(newFaculty);
  writeJSONData("faculty.json", faculty);
  res.redirect("/faculty");
});

app.get("/subjects", requireAuth, (req, res) => {
  const subjects = readJSONData("subjects.json");
  res.render("subjects", { subjects });
});

app.post("/subjects", requireAuth, (req, res) => {
  const subjects = readJSONData("subjects.json");
  const newSubject = {
    id: Date.now().toString(),
    name: req.body.name,
    code: req.body.code,
    hoursPerWeek: parseInt(req.body.hoursPerWeek),
    type: req.body.type,
    requiredEquipment: req.body.requiredEquipment
      .split(",")
      .map((e) => e.trim()),
  };
  subjects.push(newSubject);
  writeJSONData("subjects.json", subjects);
  res.redirect("/subjects");
});

app.get("/batches", requireAuth, (req, res) => {
  const batches = readJSONData("batches.json");
  const subjects = readJSONData("subjects.json");
  res.render("batches", { batches, subjects });
});

app.post("/batches", requireAuth, (req, res) => {
  const batches = readJSONData("batches.json");
  const newBatch = {
    id: Date.now().toString(),
    name: req.body.name,
    year: req.body.year,
    semester: req.body.semester,
    studentCount: parseInt(req.body.studentCount),
    subjects: req.body.subjects || [],
  };
  batches.push(newBatch);
  writeJSONData("batches.json", batches);
  res.redirect("/batches");
});

app.get("/generate-timetable", requireAuth, (req, res) => {
  const classrooms = readJSONData("classrooms.json");
  const faculty = readJSONData("faculty.json");
  const subjects = readJSONData("subjects.json");
  const batches = readJSONData("batches.json");

  res.render("generate-timetable", {
    classrooms,
    faculty,
    subjects,
    batches,
  });
});

app.post("/generate-timetable", requireAuth, (req, res) => {
  console.log("Received body:", req.body);
  const { selectedBatch, maxClassesPerDay } = req.body || {};

  // Validate input
  if (!selectedBatch || !maxClassesPerDay) {
    console.log(
      "Missing parameters - selectedBatch:",
      selectedBatch,
      "maxClassesPerDay:",
      maxClassesPerDay,
    );
    return res.json({
      error: "Missing required parameters: selectedBatch and maxClassesPerDay",
    });
  }

  // Get all required data
  const classrooms = readJSONData("classrooms.json");
  const faculty = readJSONData("faculty.json");
  const subjects = readJSONData("subjects.json");
  const batches = readJSONData("batches.json");

  // Validate that we have the necessary data
  if (classrooms.length === 0) {
    return res.json({
      error: "No classrooms available. Please add classrooms first.",
    });
  }
  if (faculty.length === 0) {
    return res.json({
      error: "No faculty members available. Please add faculty first.",
    });
  }
  if (subjects.length === 0) {
    return res.json({
      error: "No subjects available. Please add subjects first.",
    });
  }

  // Find selected batch
  const batch = batches.find((b) => b.id === selectedBatch);
  if (!batch) {
    return res.json({ error: "Batch not found" });
  }

  // Generate timetable
  const timetable = generateTimetable(
    batch,
    classrooms,
    faculty,
    subjects,
    parseInt(maxClassesPerDay),
  );

  // Save generated timetable
  const timetables = readJSONData("timetables.json");
  const newTimetable = {
    id: Date.now().toString(),
    batchId: selectedBatch,
    batchName: batch.name,
    generatedAt: new Date().toISOString(),
    schedule: timetable,
  };
  timetables.push(newTimetable);
  writeJSONData("timetables.json", timetables);

  res.json({ success: true, timetable: newTimetable });
});

app.get("/view-timetables", requireAuth, (req, res) => {
  const timetables = readJSONData("timetables.json");
  res.render("view-timetables", { timetables });
});

// Absence management routes
app.get("/absences", requireAuth, (req, res) => {
  const absences = readJSONData("absences.json");
  const faculty = readJSONData("faculty.json");
  const timetables = readJSONData("timetables.json");
  res.render("absences", { absences, faculty, timetables });
});

app.post("/absences", requireAuth, (req, res) => {
  const { facultyId, date, timeSlots, reason } = req.body;
  const absences = readJSONData("absences.json");
  const faculty = readJSONData("faculty.json");
  const timetables = readJSONData("timetables.json");

  const facultyMember = faculty.find((f) => f.id === facultyId);
  if (!facultyMember) {
    return res.json({ error: "Faculty member not found" });
  }

  // Find affected classes from timetables
  const affectedClasses = findAffectedClasses(
    facultyId,
    date,
    timeSlots,
    timetables,
  );

  const newAbsence = {
    id: Date.now().toString(),
    facultyId,
    facultyName: facultyMember.name,
    date,
    timeSlots: Array.isArray(timeSlots) ? timeSlots : [timeSlots],
    reason,
    status: "pending",
    substituteAssigned: null,
    substituteName: null,
    reportedAt: new Date().toISOString(),
    affectedClasses,
  };

  absences.push(newAbsence);
  writeJSONData("absences.json", absences);

  // Try to auto-assign substitute
  const substituteResult = autoAssignSubstitute(newAbsence, faculty);
  if (substituteResult.success) {
    newAbsence.status = "substituted";
    newAbsence.substituteAssigned = substituteResult.substitute.id;
    newAbsence.substituteName = substituteResult.substitute.name;
    newAbsence.substitutionDetails = {
      assignedAt: new Date().toISOString(),
      autoAssigned: true,
      notes:
        "Automatically assigned based on subject expertise and availability",
    };

    // Update the absence record
    const updatedAbsences = readJSONData("absences.json");
    const absenceIndex = updatedAbsences.findIndex(
      (a) => a.id === newAbsence.id,
    );
    updatedAbsences[absenceIndex] = newAbsence;
    writeJSONData("absences.json", updatedAbsences);

    res.json({
      success: true,
      message: `Absence recorded and substitute ${substituteResult.substitute.name} automatically assigned`,
      substitute: substituteResult.substitute.name,
    });
  } else {
    res.json({
      success: true,
      message:
        "Absence recorded but no suitable substitute found automatically",
      warning: substituteResult.reason,
    });
  }
});

app.post("/assign-substitute", requireAuth, (req, res) => {
  const { absenceId, substituteId } = req.body;
  const absences = readJSONData("absences.json");
  const faculty = readJSONData("faculty.json");

  const absence = absences.find((a) => a.id === absenceId);
  const substitute = faculty.find((f) => f.id === substituteId);

  if (!absence || !substitute) {
    return res.json({ error: "Absence or substitute not found" });
  }

  // Check if substitute is available
  const isAvailable = checkSubstituteAvailability(
    substitute,
    absence.date,
    absence.timeSlots,
  );
  if (!isAvailable.available) {
    return res.json({ error: isAvailable.reason });
  }

  // Update absence with substitute assignment
  absence.status = "substituted";
  absence.substituteAssigned = substituteId;
  absence.substituteName = substitute.name;
  absence.substitutionDetails = {
    assignedAt: new Date().toISOString(),
    autoAssigned: false,
    notes: "Manually assigned by administrator",
  };

  writeJSONData("absences.json", absences);
  res.json({
    success: true,
    message: `Substitute ${substitute.name} assigned successfully`,
  });
});

app.get("/substitutes", requireAuth, (req, res) => {
  const faculty = readJSONData("faculty.json");
  const substitutes = faculty.filter((f) => f.isSubstitute);
  const absences = readJSONData("absences.json");
  res.render("substitutes", { substitutes, absences, faculty });
});

app.post("/update-substitute-status", requireAuth, (req, res) => {
  const {
    facultyId,
    isSubstitute,
    substituteSubjects,
    substitutePriority,
    maxSubstituteHours,
  } = req.body;
  const faculty = readJSONData("faculty.json");

  const facultyIndex = faculty.findIndex((f) => f.id === facultyId);
  if (facultyIndex === -1) {
    return res.json({ error: "Faculty member not found" });
  }

  faculty[facultyIndex].isSubstitute = isSubstitute === "true";
  faculty[facultyIndex].substituteSubjects = substituteSubjects
    ? substituteSubjects.split(",").map((s) => s.trim())
    : [];
  faculty[facultyIndex].substitutePriority = parseInt(substitutePriority) || 0;
  faculty[facultyIndex].maxSubstituteHours = parseInt(maxSubstituteHours) || 0;

  writeJSONData("faculty.json", faculty);
  res.json({
    success: true,
    message: "Substitute status updated successfully",
  });
});

// Simple timetable generation algorithm
function generateTimetable(
  batch,
  classrooms,
  faculty,
  subjects,
  maxClassesPerDay,
) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = [
    "09:00-10:00",
    "10:00-11:00",
    "11:30-12:30",
    "12:30-13:30",
    "14:30-15:30",
    "15:30-16:30",
  ];
  const schedule = {};

  // Initialize schedule
  days.forEach((day) => {
    schedule[day] = {};
    timeSlots.forEach((slot) => {
      schedule[day][slot] = null;
    });
  });

  // Get subjects for this batch
  const batchSubjects = subjects.filter((subject) =>
    batch.subjects.includes(subject.id),
  );

  // Simple scheduling logic
  let currentSlot = 0;
  let currentDay = 0;
  let classesScheduledToday = 0;

  batchSubjects.forEach((subject) => {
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
      const availableFaculty = faculty.find((f) =>
        f.subjects.includes(subject.name),
      );

      // Find available classroom
      const availableClassroom = classrooms.find(
        (c) => c.capacity >= batch.studentCount,
      );

      if (availableFaculty && availableClassroom && !schedule[day][slot]) {
        schedule[day][slot] = {
          subject: subject.name,
          faculty: availableFaculty.name,
          classroom: availableClassroom.name,
          batch: batch.name,
        };

        currentSlot++;
        classesScheduledToday++;
      }
    }
  });

  return schedule;
}

// Helper functions for absence management
function findAffectedClasses(facultyId, date, timeSlots, timetables) {
  const affectedClasses = [];
  const faculty = readJSONData("faculty.json");
  const facultyMember = faculty.find((f) => f.id === facultyId);

  if (!facultyMember) return affectedClasses;

  // Convert date to day of week
  const dayOfWeek = new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
  });

  timetables.forEach((timetable) => {
    if (timetable.schedule && timetable.schedule[dayOfWeek]) {
      timeSlots.forEach((timeSlot) => {
        const classInfo = timetable.schedule[dayOfWeek][timeSlot];
        if (classInfo && classInfo.faculty === facultyMember.name) {
          affectedClasses.push({
            batchId: timetable.batchId,
            batchName: timetable.batchName,
            subject: classInfo.subject,
            timeSlot: timeSlot,
            classroom: classInfo.classroom,
          });
        }
      });
    }
  });

  return affectedClasses;
}

function autoAssignSubstitute(absence, faculty) {
  const substitutes = faculty.filter(
    (f) => f.isSubstitute && f.id !== absence.facultyId,
  );

  if (substitutes.length === 0) {
    return { success: false, reason: "No substitute teachers available" };
  }

  // Find substitutes who can teach the required subjects
  const suitableSubstitutes = [];

  absence.affectedClasses.forEach((classInfo) => {
    const qualifiedSubs = substitutes.filter((sub) =>
      sub.substituteSubjects.includes(classInfo.subject),
    );

    qualifiedSubs.forEach((sub) => {
      if (!suitableSubstitutes.find((s) => s.id === sub.id)) {
        suitableSubstitutes.push(sub);
      }
    });
  });

  if (suitableSubstitutes.length === 0) {
    return {
      success: false,
      reason: "No substitutes qualified for the required subjects",
    };
  }

  // Check availability and prioritize
  const availableSubstitutes = [];

  suitableSubstitutes.forEach((substitute) => {
    const availability = checkSubstituteAvailability(
      substitute,
      absence.date,
      absence.timeSlots,
    );
    if (availability.available) {
      availableSubstitutes.push({
        ...substitute,
        score: calculateSubstituteScore(substitute, absence),
      });
    }
  });

  if (availableSubstitutes.length === 0) {
    return {
      success: false,
      reason: "No substitutes available for the specified time slots",
    };
  }

  // Sort by score (higher is better)
  availableSubstitutes.sort((a, b) => b.score - a.score);

  return { success: true, substitute: availableSubstitutes[0] };
}

function checkSubstituteAvailability(substitute, date, timeSlots) {
  // Convert date to day of week
  const dayOfWeek = new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
  });

  // Check if substitute is available on that day
  if (!substitute.availableDays.includes(dayOfWeek)) {
    return {
      available: false,
      reason: `${substitute.name} is not available on ${dayOfWeek}`,
    };
  }

  // Check existing absence assignments for the same date
  const absences = readJSONData("absences.json");
  const conflictingAbsences = absences.filter(
    (absence) =>
      absence.substituteAssigned === substitute.id &&
      absence.date === date &&
      absence.status === "substituted",
  );

  for (let absence of conflictingAbsences) {
    const hasConflict = timeSlots.some((slot) =>
      absence.timeSlots.includes(slot),
    );
    if (hasConflict) {
      return {
        available: false,
        reason: `${substitute.name} is already assigned as substitute for overlapping time slots`,
      };
    }
  }

  // Check substitute's daily hour limit
  const dailySubstituteHours = conflictingAbsences.reduce((total, absence) => {
    return total + absence.timeSlots.length;
  }, 0);

  if (dailySubstituteHours + timeSlots.length > substitute.maxSubstituteHours) {
    return {
      available: false,
      reason: `Assignment would exceed ${substitute.name}'s daily substitute hour limit`,
    };
  }

  return { available: true };
}

function calculateSubstituteScore(substitute, absence) {
  let score = 0;

  // Base score from priority
  score += substitute.substitutePriority * 10;

  // Add points for subject expertise
  absence.affectedClasses.forEach((classInfo) => {
    if (substitute.subjects.includes(classInfo.subject)) {
      score += 20; // Primary expertise
    } else if (substitute.substituteSubjects.includes(classInfo.subject)) {
      score += 10; // Substitute expertise
    }
  });

  // Add points for availability (less loaded teachers get higher score)
  const absences = readJSONData("absences.json");
  const currentAssignments = absences.filter(
    (a) => a.substituteAssigned === substitute.id && a.status === "substituted",
  ).length;

  score += Math.max(0, 10 - currentAssignments);

  return score;
}

// For Vercel deployment
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Smart Classroom Scheduler running on http://localhost:${PORT}`);
  });
}

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(500).json({ 
    error: 'Internal Server Error', 
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Export for Vercel
module.exports = app;
