# 👤 User Guide: Absence Management System

Welcome to the Smart Classroom Scheduler's Absence Management System! This guide will help you understand and use all the features for managing teacher absences and substitute assignments.

## 🚀 Quick Start

### Accessing the System
1. **Login** to the Smart Classroom Scheduler
2. Navigate using the top menu:
   - **Absences** - Report and manage teacher absences
   - **Substitutes** - Configure substitute teachers

## 📋 Reporting Teacher Absences

### Step 1: Navigate to Absences Page
Click on **"Absences"** in the main navigation menu.

### Step 2: Fill Out the Absence Report Form
1. **Select Faculty Member** - Choose the teacher who will be absent
2. **Choose Date** - Select the absence date (today or future dates only)
3. **Select Time Slots** - Check all affected class periods
4. **Provide Reason** - Enter the reason for absence (required)
5. **Submit** - Click "Report Absence & Find Substitute"

### Step 3: System Response
The system will automatically:
- ✅ Find affected classes from the timetable
- 🔍 Search for qualified substitute teachers
- 📊 Rank substitutes by priority and expertise
- 🎯 Assign the best available substitute
- 📧 Update the absence status

## 🔄 Managing Substitute Teachers

### Viewing Available Substitutes
1. Click **"Substitutes"** in the navigation menu
2. View substitute teacher cards showing:
   - Primary subjects taught
   - Substitute subjects available
   - Priority level and max hours
   - Current assignments
   - Availability schedule

### Configuring Substitute Settings
1. In the **All Faculty Members** table, click **"Configure"**
2. Set the following options:
   - ✅ **Available as Substitute** - Enable/disable substitute role
   - 📚 **Substitute Subjects** - Subjects they can teach as substitutes
   - 🏆 **Priority Level** - 1 (High), 2 (Medium), 3 (Low)
   - ⏰ **Max Hours per Day** - Daily substitute hour limit

### Manual Substitute Assignment
1. Go to **Absences** page
2. Find a pending absence
3. Click **"Assign Substitute"**
4. Choose from available qualified substitutes
5. Confirm assignment

## 📊 Understanding the Dashboard

### Quick Stats Cards
- **Pending** - Absences awaiting substitute assignment
- **Substituted** - Successfully assigned substitutions
- **Available Substitutes** - Total substitute teachers configured
- **Today's Absences** - Current day absence count

### Absence Status Types
- 🟠 **Pending** - Reported but no substitute assigned yet
- 🟢 **Substituted** - Substitute teacher successfully assigned
- ⭕ **Completed** - Absence period has ended

### Assignment Types
- 🤖 **Auto-assigned** - System automatically found substitute
- 👤 **Manual** - Administrator manually assigned substitute

## 🎯 How the Auto-Assignment Works

### Smart Matching Algorithm
The system considers multiple factors:

1. **Subject Expertise** 🎓
   - Primary subject teachers get highest priority
   - Substitute-qualified teachers get medium priority

2. **Availability Check** 📅
   - Verifies teacher availability on the absence date
   - Checks for conflicting substitute assignments
   - Respects daily hour limits

3. **Priority Scoring** 🏆
   - Priority Level 1 = Highest preference
   - Priority Level 2 = Medium preference
   - Priority Level 3 = Lowest preference

4. **Workload Balance** ⚖️
   - Distributes assignments fairly among substitutes
   - Considers current substitute workload

### Example Scoring
```
Total Score = (Priority × 10) + Subject Expertise + Availability Bonus

Where:
- Priority 1 = 10 points, Priority 2 = 20 points, Priority 3 = 30 points
- Primary subject = +20 points
- Substitute subject = +10 points
- Lower workload = bonus points
```

## 📱 Using the Interface

### Absence Report Form
- **Faculty Dropdown** - Searchable list of all teachers
- **Date Picker** - Calendar with minimum date validation
- **Time Slot Checkboxes** - Visual time period selection
- **Reason Text Area** - Required field for absence justification
- **Real-time Validation** - Immediate feedback on form completion

### Substitute Teacher Cards
Each card displays:
- 👤 **Teacher Information** - Name, email, contact details
- 📚 **Primary Subjects** - Blue badges for regular subjects
- 🔄 **Substitute Subjects** - Green badges for additional capabilities
- 📅 **Available Days** - Abbreviated day names (Mon, Tue, etc.)
- 📊 **Current Stats** - Priority level, max hours, active assignments

### Status Tracking Table
- **Sortable Columns** - Click headers to sort by different criteria
- **Action Buttons** - Context-sensitive options for each absence
- **Status Badges** - Color-coded status indicators
- **Hover Details** - Additional information on mouse hover

## ⚙️ Best Practices

### For School Administrators

#### Setting Up the System
1. **Configure Substitutes Early** 🕐
   - Enable substitute status for qualified teachers
   - Set realistic priority levels and hour limits
   - Ensure substitute subjects are comprehensive

2. **Monitor Assignments** 👀
   - Regularly check auto-assignments for accuracy
   - Review substitute workload distribution
   - Adjust priorities based on performance

3. **Maintain Data Quality** 📊
   - Keep teacher availability schedules updated
   - Remove or update inactive faculty members
   - Verify substitute subject qualifications

#### Daily Operations
- **Check Dashboard Daily** - Monitor pending absences and assignments
- **Review Auto-Assignments** - Verify system choices are appropriate  
- **Handle Conflicts Manually** - Override automatic assignments when needed
- **Communicate Changes** - Inform relevant parties of substitute assignments

### For Teachers and Staff

#### Reporting Absences
1. **Report Early** ⏰ - Submit absence reports as soon as possible
2. **Be Specific** 📝 - Provide clear, detailed reasons for absence
3. **Check Time Slots** ✅ - Carefully select all affected periods
4. **Follow Up** 📞 - Verify substitute assignment confirmation

#### Substitute Teachers
1. **Keep Skills Updated** 📚 - Maintain qualifications for substitute subjects
2. **Update Availability** 📅 - Inform system of schedule changes
3. **Set Realistic Limits** ⚖️ - Configure appropriate daily hour maximums
4. **Accept Assignments Promptly** ✅ - Respond quickly to assignment notifications

## 🔧 Troubleshooting

### Common Issues and Solutions

#### "No Suitable Substitute Found"
**Causes:**
- No substitutes qualified for the subject
- All qualified substitutes are unavailable
- Daily hour limits exceeded for available substitutes

**Solutions:**
- Configure more teachers as substitutes for the subject
- Increase daily hour limits for existing substitutes
- Manually assign a substitute with related subject expertise

#### "Assignment Failed" 
**Causes:**
- Substitute already assigned to conflicting time slot
- Teacher not available on the requested day
- System validation errors

**Solutions:**
- Check substitute's existing assignments for conflicts
- Verify substitute's availability schedule
- Try manual assignment with different substitute

#### Missing Affected Classes
**Causes:**
- Timetable not generated for the batch
- Faculty name mismatch between timetable and faculty list
- Outdated timetable data

**Solutions:**
- Generate or update timetables for affected batches
- Verify faculty names match exactly across all data
- Refresh timetable data if recently modified

### Getting Help
If you encounter issues not covered here:
1. Check the system logs for error messages
2. Verify data consistency across all modules
3. Contact technical support with specific error details
4. Document the issue for future reference

## 📋 Workflow Examples

### Example 1: Emergency Absence
**Scenario:** Dr. Smith calls in sick at 8 AM for a 9 AM Mathematics class

**Steps:**
1. Administrator opens Absences page
2. Selects "Dr. Smith" from faculty dropdown
3. Sets today's date
4. Checks "09:00-10:00" time slot
5. Enters reason: "Sudden illness"
6. Clicks "Report Absence & Find Substitute"
7. System finds and assigns qualified substitute automatically
8. Administrator confirms assignment and notifies relevant parties

### Example 2: Planned Conference Absence
**Scenario:** Prof. Johnson will attend a 2-day conference next week

**Steps:**
1. Prof. Johnson or administrator reports absence in advance
2. Selects multiple days and time slots for the conference period  
3. System processes each day separately
4. Auto-assigns substitutes based on availability and expertise
5. Administrator reviews all assignments for consistency
6. Makes manual adjustments if needed for better coverage

### Example 3: No Auto-Assignment Available
**Scenario:** Chemistry teacher absent but no qualified Chemistry substitutes

**Steps:**
1. System reports "No suitable substitute found automatically"
2. Administrator reviews manually assignable substitutes
3. Chooses a Physics teacher with basic Chemistry knowledge
4. Makes manual assignment with note about subject difference
5. Provides additional materials or guidance to substitute
6. Documents the solution for future similar situations

## 🔮 Advanced Features

### Bulk Operations
- **Multiple Day Absences** - Report absences spanning several days
- **Recurring Absences** - Handle regular absence patterns
- **Batch Processing** - Process multiple absences simultaneously

### Reporting and Analytics
- **Assignment Success Rate** - Track auto-assignment effectiveness
- **Substitute Utilization** - Monitor workload distribution
- **Absence Patterns** - Identify trends and frequent absences
- **Performance Metrics** - Measure system efficiency

### Integration Features
- **Timetable Synchronization** - Real-time updates with schedule changes
- **Faculty Management** - Seamless integration with teacher records
- **Classroom Booking** - Coordinate with room assignments
- **Notification System** - Automated alerts and confirmations

## 📚 Glossary

**Absence** - A reported period when a faculty member is unavailable for scheduled classes

**Auto-Assignment** - System-generated substitute teacher assignment based on algorithms

**Batch** - A group of students with shared class schedules

**Manual Assignment** - Administrator-selected substitute teacher assignment

**Priority Level** - Ranking system for substitute teacher preference (1=High, 2=Medium, 3=Low)

**Qualified Substitute** - A teacher authorized and capable of teaching specific subjects

**Status** - Current state of an absence (Pending, Substituted, Completed)

**Substitute Hours** - Maximum number of hours a teacher can work as a substitute per day

**Time Slot** - Specific period during the day when classes are scheduled

**Workload Balance** - Fair distribution of substitute assignments among available teachers

---

## 📞 Support and Feedback

For additional help or feature requests:
- 📧 Contact your system administrator
- 📖 Refer to the main system documentation
- 🐛 Report bugs or issues through proper channels
- 💡 Submit improvement suggestions

**Remember:** The absence management system is designed to minimize disruption to student learning while efficiently managing teacher resources. Regular use and proper configuration will maximize its effectiveness for your institution.

---

*Last updated: December 2024*
*Version: 1.0*