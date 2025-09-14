# 🎓 Smart Classroom Scheduler

A modern, intelligent timetable generation system that optimizes classroom scheduling, faculty assignments, and resource allocation for educational institutions.

![Smart Classroom Scheduler](https://img.shields.io/badge/Node.js-Express-green) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-blue) ![Alpine.js](https://img.shields.io/badge/Alpine.js-Reactive-purple) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first approach with beautiful gradients
- **Interactive Dashboard**: Real-time statistics and data visualization
- **Smooth Animations**: AOS scroll animations and hover effects
- **Modern Components**: Alpine.js reactive components
- **Professional Design**: Tailwind CSS with custom color schemes

### 🏫 Core Functionality
- **Classroom Management**: Create and manage classroom spaces with equipment
- **Faculty Management**: Register faculty with subjects and availability
- **Subject Management**: Define subjects with requirements and hours
- **Batch Management**: Create student batches with subject assignments
- **Timetable Generation**: Intelligent algorithm for optimal scheduling
- **Export & Print**: Export timetables to CSV and print functionality

### 🛠️ Technical Features
- **Real-time Updates**: Live form validation and feedback
- **Data Visualization**: Chart.js integration for statistics
- **Page Transitions**: Barba.js for smooth navigation
- **Mobile Optimized**: Touch-friendly interface for all devices
- **Cross-browser**: Compatible with all modern browsers

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Amandot/smartclassrom.git
   cd smartclassrom
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Credentials
- **Username**: `admin`
- **Password**: `admin123`

## 📱 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Modern+Dashboard+with+Statistics)

### Timetable Generation
![Timetable Generation](https://via.placeholder.com/800x400/10B981/FFFFFF?text=Intelligent+Timetable+Generation)

### Mobile Responsive
![Mobile View](https://via.placeholder.com/400x800/F59E0B/FFFFFF?text=Mobile+Responsive+Design)

## 🏗️ Project Structure

```
smart-classroom-scheduler/
├── 📁 data/                 # JSON data files
│   ├── batches.json        # Student batches
│   ├── classrooms.json     # Classroom information
│   ├── faculty.json        # Faculty members
│   ├── subjects.json       # Academic subjects
│   └── timetables.json     # Generated timetables
├── 📁 public/              # Static assets
│   └── styles.css          # Custom styles
├── 📁 views/               # EJS templates
│   ├── dashboard.ejs       # Main dashboard
│   ├── login.ejs          # Login page
│   ├── classrooms.ejs     # Classroom management
│   ├── faculty.ejs        # Faculty management
│   ├── subjects.ejs       # Subject management
│   ├── batches.ejs        # Batch management
│   ├── generate-timetable.ejs # Timetable generation
│   ├── view-timetables.ejs    # View timetables
│   └── layout.ejs         # Main layout template
├── 📄 server.js            # Express server
├── 📄 package.json         # Dependencies
└── 📄 README.md           # This file
```

## 🎯 Usage

### 1. Setup Data
- Add classrooms with capacity and equipment
- Register faculty members with subjects and availability
- Create subjects with requirements and weekly hours
- Set up student batches with subject assignments

### 2. Generate Timetables
- Select a batch for timetable generation
- Set maximum classes per day
- Click "Generate Optimized Timetable"
- View, print, or export the generated timetable

### 3. Manage System
- View statistics on the dashboard
- Monitor classroom utilization
- Track faculty workload
- Export data for reporting

## 🛠️ Tech Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **EJS**: Templating engine
- **Express Session**: Session management

### Frontend
- **Tailwind CSS**: Utility-first CSS framework
- **Alpine.js**: Lightweight reactive framework
- **Chart.js**: Data visualization
- **AOS**: Animate On Scroll library
- **Barba.js**: Page transitions
- **Font Awesome**: Icons

### Development
- **Git**: Version control
- **GitHub**: Code repository
- **VS Code**: Recommended IDE

## 📊 Features in Detail

### Dashboard
- **Statistics Cards**: Real-time data overview
- **Quick Actions**: Direct access to common tasks
- **Recent Activity**: Timeline of system events
- **Data Visualization**: Charts for utilization and workload

### Classroom Management
- **Capacity Planning**: Set classroom capacity
- **Equipment Tracking**: Manage required equipment
- **Type Classification**: Lecture halls, labs, seminar rooms
- **Visual Cards**: Beautiful classroom display

### Faculty Management
- **Subject Assignment**: Link faculty to subjects
- **Availability**: Set available days and hours
- **Workload Tracking**: Monitor teaching hours
- **Contact Information**: Email and details

### Subject Management
- **Requirements**: Define equipment needs
- **Hours Planning**: Set weekly hours
- **Type Classification**: Theory, practical, lab
- **Code System**: Subject codes for organization

### Batch Management
- **Student Count**: Track batch size
- **Subject Selection**: Assign subjects to batches
- **Academic Year**: Year and semester tracking
- **Progress Visualization**: Academic progress bars

### Timetable Generation
- **Intelligent Algorithm**: Optimizes scheduling
- **Conflict Resolution**: Prevents scheduling conflicts
- **Resource Allocation**: Matches classrooms and faculty
- **Flexible Parameters**: Customizable constraints

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) to Purple (#8B5CF6)
- **Secondary**: Green (#10B981) to Blue (#3B82F6)
- **Accent**: Orange (#F59E0B) to Red (#EF4444)
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Responsive**: Scales across all devices

### Components
- **Cards**: Rounded corners with shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean inputs with validation
- **Navigation**: Responsive with mobile menu

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=your-secret-key
```

### Customization
- **Colors**: Modify Tailwind config in layout.ejs
- **Animations**: Adjust AOS settings
- **Charts**: Customize Chart.js configurations
- **Layout**: Modify EJS templates

## 📈 Performance

- **Fast Loading**: Optimized assets and code
- **Responsive**: Mobile-first design
- **Accessible**: WCAG compliant
- **SEO Ready**: Meta tags and structure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Tailwind CSS** for the amazing utility framework
- **Alpine.js** for lightweight reactivity
- **Chart.js** for beautiful data visualization
- **Font Awesome** for comprehensive icon library
- **Express.js** community for excellent documentation

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

**Made with ❤️ for educational institutions worldwide**

⭐ Star this repository if you find it helpful!