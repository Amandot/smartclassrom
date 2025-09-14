# Smart Classroom & Timetable Scheduler - MVP

A web-based platform for efficient classroom scheduling and timetable generation for higher education institutions.

## Features

### ✅ Implemented in MVP:
- **User Authentication**: Simple login system (admin/admin123)
- **Classroom Management**: Add and manage classroom information
- **Faculty Management**: Add faculty members with their subjects and availability
- **Subject Management**: Configure subjects with weekly hour requirements
- **Batch Management**: Create student batches and assign subjects
- **Timetable Generation**: Generate optimized timetables using constraint-based scheduling
- **Timetable Viewing**: View, print, and export generated timetables
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, EJS templates
- **Storage**: JSON files (for MVP simplicity)
- **Styling**: Custom CSS with Font Awesome icons
- **Authentication**: Express Session-based authentication

## Installation & Setup

1. **Clone/Download** the project files
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the server**:
   ```bash
   npm start
   ```
4. **Open your browser** and navigate to: `http://localhost:3000`

## Usage Guide

### 1. Login
- Username: `admin`
- Password: `admin123`

### 2. Setup Process (First-time setup):
1. **Add Classrooms**: Configure available rooms with capacity and equipment
2. **Add Faculty**: Add faculty members and specify their subjects and availability
3. **Add Subjects**: Create subjects with weekly hour requirements
4. **Create Batches**: Set up student batches and assign subjects to them
5. **Generate Timetables**: Use the generation tool to create optimized schedules

### 3. Key Parameters Handled:
- Number of classrooms and their capacity
- Faculty availability and subjects they teach
- Subject weekly hour requirements
- Student batch sizes
- Maximum classes per day constraints
- Equipment requirements matching

## Scheduling Algorithm

The MVP uses a simple constraint-based scheduling algorithm that:
- Considers classroom capacity vs batch size
- Matches faculty expertise with subjects
- Respects maximum classes per day limits
- Distributes classes across the week
- Avoids conflicts in time slots

## File Structure

```
smart-classroom-scheduler/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── public/
│   └── styles.css         # CSS styling
├── views/                 # EJS templates
│   ├── login.ejs
│   ├── dashboard.ejs
│   ├── classrooms.ejs
│   ├── faculty.ejs
│   ├── subjects.ejs
│   ├── batches.ejs
│   ├── generate-timetable.ejs
│   └── view-timetables.ejs
├── data/                  # JSON data files
│   ├── classrooms.json
│   ├── faculty.json
│   ├── subjects.json
│   ├── batches.json
│   └── timetables.json
└── README.md
```

## Sample Test Data

Once logged in, try adding:

### Classrooms:
- Room A-101 (Capacity: 60, Type: Lecture, Equipment: Projector, Whiteboard)
- Lab-1 (Capacity: 30, Type: Lab, Equipment: Computer, Projector)

### Faculty:
- Dr. John Smith (Mathematics, Physics - Max 6 hours/day)
- Prof. Sarah Jones (Computer Science, Programming - Max 5 hours/day)

### Subjects:
- Mathematics (MATH101, 4 hours/week, Theory)
- Physics (PHY101, 3 hours/week, Theory)
- Programming (CS201, 5 hours/week, Practical)

### Batch:
- CS-2024-A (Year: 2024-25, Semester: 1, Students: 45)
- Assign all subjects to this batch

Then generate a timetable!

## Future Enhancements (Beyond MVP)

- Database integration (MySQL/PostgreSQL)
- Advanced scheduling algorithms (Genetic Algorithm, AI-based optimization)
- Multi-department and multi-shift support
- Conflict detection and resolution suggestions
- Faculty workload analysis and reports
- Student attendance integration
- Mobile app
- API endpoints for external integrations
- Room booking and resource management
- Automated notifications
- Advanced reporting and analytics

## Technical Notes

- **Data Persistence**: Uses JSON files for simplicity in MVP
- **Session Management**: Simple session-based authentication
- **Error Handling**: Basic error handling implemented
- **Responsive Design**: Mobile-friendly interface
- **Print Support**: Timetables can be printed directly

## Troubleshooting

1. **Port 3000 already in use**: Change the PORT in server.js or kill the existing process
2. **Cannot find module**: Run `npm install` to install dependencies
3. **Login issues**: Use admin/admin123 (case-sensitive)
4. **Timetable not generating**: Ensure you have added classrooms, faculty, subjects, and batches first

## Support

This is an MVP (Minimum Viable Product) demonstration. For production use, consider:
- Proper database implementation
- Enhanced security measures
- Advanced scheduling algorithms
- Comprehensive testing
- User role management
- Data backup and recovery systems

---

**Smart Classroom Scheduler MVP v1.0**
*Developed for efficient educational scheduling*