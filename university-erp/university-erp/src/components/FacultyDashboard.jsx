import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const FacultyDashboard = ({ facultyId, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const { data, updateBatchAttendance, updateBatchMarks, getFacultyCourses, getStudentsBySectionAndCourse } = useData();

  const facultyDataFromContext = data.faculty[facultyId] || {
    profile: {
      name: 'Dr. Robert Brown',
      id: facultyId,
      department: 'Computer Science Engineering',
      designation: 'Professor & HOD'
    }
  };

  // Get faculty courses from context
  const facultyCourses = getFacultyCourses(facultyId);

  // Static data for other sections (can be enhanced later)
  const staticFacultyData = {
    profile: {
      ...facultyDataFromContext.profile,
      email: 'robert.brown@kluniversity.in',
      phone: '+91 9876543210',
      qualification: 'Ph.D. in Computer Science',
      experience: '15 years',
      joiningDate: '2015-08-01',
      office: 'Block A, Room 205',
      researchArea: 'Machine Learning, Data Science'
    },
    overview: {
      coursesHandling: facultyCourses.length,
      totalStudents: facultyCourses.reduce((total, course) => 
        total + course.sections.reduce((secTotal, section) => 
          secTotal + getStudentsBySectionAndCourse(section, course.code).length, 0), 0),
      researchPapers: 23,
      projectsCompleted: 15,
      conferences: 8,
      workshops: 12
    },
    timetable: {
      weeklySchedule: [
        { 
          day: 'Monday', 
          slots: [
            { time: '9:00-10:00', subject: 'Data Structures', section: 'CSE-A', room: 'LT-101', type: 'Lecture' },
            { time: '10:00-11:00', subject: 'Data Structures', section: 'CSE-A', room: 'LT-101', type: 'Tutorial' },
            { time: '2:00-3:30', subject: 'Machine Learning', section: 'CSE-A', room: 'Lab-301', type: 'Lab' },
            { time: '4:00-5:30', subject: 'Web Technologies', section: 'CSE-C', room: 'Lab-302', type: 'Lab' }
          ] 
        },
        { 
          day: 'Tuesday', 
          slots: [
            { time: '9:00-10:30', subject: 'Artificial Intelligence', section: 'CSE-B', room: 'LT-103', type: 'Lecture' },
            { time: '11:00-12:30', subject: 'Database Systems', section: 'CSE-B', room: 'LT-102', type: 'Lecture' },
            { time: '3:00-4:00', subject: 'Research Guidance', section: 'M.Tech', room: 'HOD Cabin', type: 'Meeting' }
          ] 
        }
      ]
    },
    salary: {
      currentMonth: {
        basic: '₹85,000',
        hra: '₹34,000',
        da: '₹17,000',
        specialAllowance: '₹25,000',
        researchGrant: '₹15,000',
        totalEarnings: '₹1,76,000',
        deductions: '₹21,500',
        netSalary: '₹1,54,500'
      },
      history: [
        { month: 'November 2024', netSalary: '₹1,54,500', status: 'Paid' },
        { month: 'October 2024', netSalary: '₹1,54,500', status: 'Paid' }
      ]
    },
    research: {
      publications: [
        { title: 'Advanced ML Algorithms for Big Data', journal: 'IEEE Transactions', year: '2024', status: 'Published', impactFactor: '8.9' }
      ],
      projects: [
        { title: 'AI Based Learning System', funding: '₹15,00,000', duration: '2 years', status: 'Ongoing', students: 4 }
      ],
      phdStudents: [
        { name: 'Michael Chen', topic: 'Explainable AI', status: '2nd Year', progress: '60%' }
      ]
    },
    committees: {
      assigned: [
        { name: 'Academic Council', role: 'Member', meetings: 'Monthly' },
        { name: 'Research Committee', role: 'Chairperson', meetings: 'Bi-weekly' }
      ]
    }
  };

  const facultyData = {
    ...staticFacultyData,
    profile: {
      ...staticFacultyData.profile,
      ...facultyDataFromContext.profile
    }
  };

  const styles = {
    container: {
      minHeight: 'calc(100vh - 120px)',
      backgroundColor: '#f5f7fa',
      fontFamily: 'Arial, sans-serif'
    },
    dashboard: {
      padding: '20px'
    },
    header: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    },
    welcomeTitle: {
      fontSize: '28px',
      color: '#2d3748',
      marginBottom: '10px'
    },
    profileGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '15px',
      marginTop: '20px'
    },
    profileItem: {
      padding: '15px',
      backgroundColor: '#f0f9ff',
      borderRadius: '8px',
      borderLeft: '4px solid #2c5282'
    },
    tabs: {
      display: 'flex',
      gap: '8px',
      marginBottom: '20px',
      flexWrap: 'wrap',
      backgroundColor: 'white',
      padding: '10px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    tab: {
      padding: '12px 20px',
      backgroundColor: 'white',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s',
      fontSize: '14px'
    },
    activeTab: {
      backgroundColor: '#2c5282',
      color: 'white',
      borderColor: '#2c5282'
    },
    content: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      minHeight: '400px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px'
    },
    card: {
      backgroundColor: '#f8fafc',
      padding: '20px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0'
    },
    cardTitle: {
      fontSize: '18px',
      color: '#2d3748',
      marginBottom: '15px',
      fontWeight: '600',
      borderBottom: '2px solid #e2e8f0',
      paddingBottom: '10px'
    },
    list: {
      listStyle: 'none',
      padding: 0
    },
    listItem: {
      padding: '12px 0',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    statusGood: {
      color: '#38a169',
      fontWeight: '600',
      backgroundColor: '#f0fff4',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    statusWarning: {
      color: '#d69e2e',
      fontWeight: '600',
      backgroundColor: '#fffbeb',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    statusPending: {
      color: '#e53e3e',
      fontWeight: '600',
      backgroundColor: '#fed7d7',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    statusInfo: {
      color: '#3182ce',
      fontWeight: '600',
      backgroundColor: '#ebf8ff',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '15px'
    },
    tableHeader: {
      backgroundColor: '#2c5282',
      color: 'white',
      padding: '12px',
      textAlign: 'left',
      fontWeight: '600'
    },
    tableCell: {
      padding: '12px',
      borderBottom: '1px solid #e2e8f0',
      textAlign: 'left'
    },
    logoutBtn: {
      backgroundColor: '#e53e3e',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600',
      height: 'fit-content'
    },
    progressBar: {
      width: '100%',
      height: '8px',
      backgroundColor: '#e2e8f0',
      borderRadius: '4px',
      overflow: 'hidden',
      marginTop: '5px'
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#38a169',
      borderRadius: '4px'
    },
    button: {
      backgroundColor: '#2c5282',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600',
      margin: '5px'
    }
  };

  // Attendance Management Component
  const AttendanceManager = ({ courseCode, section }) => {
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceRecords, setAttendanceRecords] = useState({});
    
    const students = getStudentsBySectionAndCourse(section, courseCode);

    const handleAttendanceChange = (studentId, isPresent) => {
      setAttendanceRecords(prev => ({
        ...prev,
        [studentId]: isPresent
      }));
    };

    const submitAttendance = () => {
      if (Object.keys(attendanceRecords).length === 0) {
        alert('Please mark attendance for at least one student');
        return;
      }

      updateBatchAttendance(courseCode, section, attendanceDate, attendanceRecords);
      alert('Attendance submitted successfully!');
      setAttendanceRecords({});
    };

    return (
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Take Attendance - {courseCode} - {section}</h3>
        <div style={{ marginBottom: '15px' }}>
          <label>Date: </label>
          <input 
            type="date" 
            value={attendanceDate}
            onChange={(e) => setAttendanceDate(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
          />
        </div>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Student ID</th>
              <th style={styles.tableHeader}>Name</th>
              <th style={styles.tableHeader}>Current Attendance</th>
              <th style={styles.tableHeader}>Mark Present/Absent</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{student.profile.id}</td>
                <td style={styles.tableCell}>{student.profile.name}</td>
                <td style={styles.tableCell}>
                  {student.attendance[courseCode] ? 
                    `${student.attendance[courseCode].attended}/${student.attendance[courseCode].total} (${student.attendance[courseCode].percentage})` 
                    : '0/0 (0%)'}
                </td>
                <td style={styles.tableCell}>
                  <button 
                    style={{
                      ...styles.button, 
                      backgroundColor: attendanceRecords[student.profile.id] === true ? '#38a169' : '#2c5282',
                      marginRight: '5px'
                    }}
                    onClick={() => handleAttendanceChange(student.profile.id, true)}
                  >
                    Present
                  </button>
                  <button 
                    style={{
                      ...styles.button, 
                      backgroundColor: attendanceRecords[student.profile.id] === false ? '#e53e3e' : '#2c5282'
                    }}
                    onClick={() => handleAttendanceChange(student.profile.id, false)}
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button 
          style={{...styles.button, marginTop: '15px', backgroundColor: '#38a169'}}
          onClick={submitAttendance}
        >
          Submit Attendance
        </button>
      </div>
    );
  };

  // Marks Management Component
  const MarksManager = ({ courseCode, section }) => {
    const [examType, setExamType] = useState('internal1');
    const [marksRecords, setMarksRecords] = useState({});
    
    const students = getStudentsBySectionAndCourse(section, courseCode);

    const handleMarksChange = (studentId, marks) => {
      setMarksRecords(prev => ({
        ...prev,
        [studentId]: marks
      }));
    };

    const submitMarks = () => {
      if (Object.keys(marksRecords).length === 0) {
        alert('Please enter marks for at least one student');
        return;
      }

      updateBatchMarks(courseCode, section, examType, marksRecords);
      alert('Marks submitted successfully!');
      setMarksRecords({});
    };

    return (
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Enter Marks - {courseCode} - {section}</h3>
        <div style={{ marginBottom: '15px' }}>
          <label>Exam Type: </label>
          <select 
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
          >
            <option value="internal1">Internal 1</option>
            <option value="internal2">Internal 2</option>
            <option value="assignment">Assignment</option>
            <option value="quiz">Quiz</option>
          </select>
        </div>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Student ID</th>
              <th style={styles.tableHeader}>Name</th>
              <th style={styles.tableHeader}>Current Marks</th>
              <th style={styles.tableHeader}>Enter Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{student.profile.id}</td>
                <td style={styles.tableCell}>{student.profile.name}</td>
                <td style={styles.tableCell}>
                  {student.marks[courseCode] ? 
                    Object.entries(student.marks[courseCode]).map(([key, value]) => (
                      <div key={key} style={{fontSize: '12px'}}>{key}: {value}</div>
                    ))
                    : 'No marks yet'}
                </td>
                <td style={styles.tableCell}>
                  <input 
                    type="text"
                    placeholder="e.g., 25/30"
                    value={marksRecords[student.profile.id] || ''}
                    onChange={(e) => handleMarksChange(student.profile.id, e.target.value)}
                    style={{ padding: '5px', width: '100px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button 
          style={{...styles.button, marginTop: '15px', backgroundColor: '#38a169'}}
          onClick={submitMarks}
        >
          Submit Marks
        </button>
      </div>
    );
  };

  // Student List View Component
  const StudentListView = ({ courseCode, section }) => {
    const students = getStudentsBySectionAndCourse(section, courseCode);

    return (
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Students - {courseCode} - {section} ({students.length} students)</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Student ID</th>
              <th style={styles.tableHeader}>Name</th>
              <th style={styles.tableHeader}>Section</th>
              <th style={styles.tableHeader}>Email</th>
              <th style={styles.tableHeader}>Attendance</th>
              <th style={styles.tableHeader}>Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{student.profile.id}</td>
                <td style={styles.tableCell}>{student.profile.name}</td>
                <td style={styles.tableCell}>{student.profile.section}</td>
                <td style={styles.tableCell}>{student.profile.email}</td>
                <td style={styles.tableCell}>
                  {student.attendance[courseCode] ? 
                    <span style={parseInt(student.attendance[courseCode].percentage) > 75 ? styles.statusGood : styles.statusWarning}>
                      {student.attendance[courseCode].attended}/{student.attendance[courseCode].total} ({student.attendance[courseCode].percentage})
                    </span>
                    : 'No attendance'}
                </td>
                <td style={styles.tableCell}>
                  {student.marks[courseCode] ? 
                    Object.entries(student.marks[courseCode]).map(([key, value]) => (
                      <div key={key} style={{fontSize: '12px'}}>{key}: {value}</div>
                    ))
                    : 'No marks'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // Render functions for each tab
  const renderOverview = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Academic Summary</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Courses Handling:</span>
            <span style={styles.statusGood}>{facultyData.overview.coursesHandling}</span>
          </div>
          <div style={styles.listItem}>
            <span>Total Students:</span>
            <span style={styles.statusInfo}>{facultyData.overview.totalStudents}</span>
          </div>
          <div style={styles.listItem}>
            <span>Research Papers:</span>
            <span style={styles.statusGood}>{facultyData.overview.researchPapers}</span>
          </div>
          <div style={styles.listItem}>
            <span>Projects Completed:</span>
            <span>{facultyData.overview.projectsCompleted}</span>
          </div>
          <div style={styles.listItem}>
            <span>Conferences Attended:</span>
            <span style={styles.statusInfo}>{facultyData.overview.conferences}</span>
          </div>
          <div style={styles.listItem}>
            <span>Workshops Conducted:</span>
            <span>{facultyData.overview.workshops}</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>My Courses</h3>
        <ul style={styles.list}>
          {facultyCourses.map((course, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{course.code}</strong><br />
                <small>{course.name}</small>
              </div>
              <span style={styles.statusInfo}>
                {course.sections.length} section(s)
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Quick Actions</h3>
        <div style={{padding: '15px'}}>
          <button 
            style={{...styles.button, width: '100%', marginBottom: '10px'}}
            onClick={() => setActiveTab('attendance')}
          >
            Take Attendance
          </button>
          <button 
            style={{...styles.button, width: '100%', marginBottom: '10px'}}
            onClick={() => setActiveTab('marks')}
          >
            Enter Marks
          </button>
          <button 
            style={{...styles.button, width: '100%'}}
            onClick={() => setActiveTab('students')}
          >
            View Students
          </button>
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>My Courses ({facultyCourses.length} courses)</h3>
      <div style={styles.grid}>
        {facultyCourses.map((course, index) => (
          <div key={index} style={{...styles.card, backgroundColor: '#f0f9ff'}}>
            <h4 style={{color: '#2c5282', marginBottom: '10px'}}>{course.code} - {course.name}</h4>
            <p><strong>Sections:</strong> {course.sections.join(', ')}</p>
            <p><strong>Total Students:</strong> {
              course.sections.reduce((total, section) => 
                total + getStudentsBySectionAndCourse(section, course.code).length, 0)
            }</p>
            <div style={{marginTop: '15px'}}>
              <button 
                style={{...styles.button, marginRight: '5px'}}
                onClick={() => setActiveTab('attendance')}
              >
                Take Attendance
              </button>
              <button 
                style={styles.button}
                onClick={() => setActiveTab('marks')}
              >
                Enter Marks
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAttendanceManagement = () => (
    <div>
      <h3 style={{marginBottom: '20px'}}>Attendance Management</h3>
      {facultyCourses.length === 0 ? (
        <div style={styles.card}>
          <p>No courses assigned to you.</p>
        </div>
      ) : (
        facultyCourses.map((course, index) =>
          course.sections.map((section, secIndex) => (
            <AttendanceManager key={`${course.code}-${section}`} courseCode={course.code} section={section} />
          ))
        )
      )}
    </div>
  );

  const renderMarksManagement = () => (
    <div>
      <h3 style={{marginBottom: '20px'}}>Marks Management</h3>
      {facultyCourses.length === 0 ? (
        <div style={styles.card}>
          <p>No courses assigned to you.</p>
        </div>
      ) : (
        facultyCourses.map((course, index) =>
          course.sections.map((section, secIndex) => (
            <MarksManager key={`${course.code}-${section}`} courseCode={course.code} section={section} />
          ))
        )
      )}
    </div>
  );

  const renderStudentManagement = () => (
    <div>
      <h3 style={{marginBottom: '20px'}}>Student Management</h3>
      {facultyCourses.length === 0 ? (
        <div style={styles.card}>
          <p>No courses assigned to you.</p>
        </div>
      ) : (
        facultyCourses.map((course, index) =>
          course.sections.map((section, secIndex) => (
            <StudentListView key={`${course.code}-${section}`} courseCode={course.code} section={section} />
          ))
        )
      )}
    </div>
  );

  const renderTimetable = () => (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>Weekly Teaching Schedule</h3>
      <div style={styles.grid}>
        {facultyData.timetable.weeklySchedule.map((day, index) => (
          <div key={index} style={{...styles.card, backgroundColor: '#f0f9ff'}}>
            <h4 style={{color: '#2c5282', marginBottom: '15px'}}>{day.day}</h4>
            <ul style={styles.list}>
              {day.slots.map((slot, slotIndex) => (
                <li key={slotIndex} style={{...styles.listItem, borderBottom: '1px solid #e2e8f0', padding: '8px 0'}}>
                  <div style={{flex: 1}}>
                    <div style={{fontWeight: '600'}}>{slot.time}</div>
                    <div style={{fontSize: '14px', color: '#4a5568'}}>
                      {slot.subject} - {slot.section}
                    </div>
                    <div style={{fontSize: '12px', color: '#718096'}}>
                      Type: {slot.type}
                    </div>
                  </div>
                  <span style={slot.type === 'Lab' ? styles.statusInfo : styles.statusWarning}>
                    {slot.room}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSalary = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Current Month Salary Details</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Basic Salary:</span>
            <span>{facultyData.salary.currentMonth.basic}</span>
          </div>
          <div style={styles.listItem}>
            <span>HRA:</span>
            <span>{facultyData.salary.currentMonth.hra}</span>
          </div>
          <div style={styles.listItem}>
            <span>DA:</span>
            <span>{facultyData.salary.currentMonth.da}</span>
          </div>
          <div style={styles.listItem}>
            <span>Special Allowance:</span>
            <span>{facultyData.salary.currentMonth.specialAllowance}</span>
          </div>
          <div style={styles.listItem}>
            <span>Research Grant:</span>
            <span style={styles.statusInfo}>{facultyData.salary.currentMonth.researchGrant}</span>
          </div>
          <div style={{...styles.listItem, borderTop: '2px solid #e2e8f0', fontWeight: '600'}}>
            <span>Total Earnings:</span>
            <span style={styles.statusGood}>{facultyData.salary.currentMonth.totalEarnings}</span>
          </div>
          <div style={styles.listItem}>
            <span>Deductions:</span>
            <span style={styles.statusPending}>{facultyData.salary.currentMonth.deductions}</span>
          </div>
          <div style={{...styles.listItem, borderTop: '2px solid #e2e8f0', fontWeight: '600'}}>
            <span>Net Salary:</span>
            <span style={styles.statusGood}>{facultyData.salary.currentMonth.netSalary}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResearch = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Research Publications</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Title</th>
              <th style={styles.tableHeader}>Journal</th>
              <th style={styles.tableHeader}>Year</th>
              <th style={styles.tableHeader}>Impact Factor</th>
              <th style={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {facultyData.research.publications.map((pub, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{pub.title}</td>
                <td style={styles.tableCell}>{pub.journal}</td>
                <td style={styles.tableCell}>{pub.year}</td>
                <td style={styles.tableCell}>{pub.impactFactor}</td>
                <td style={styles.tableCell}>
                  <span style={pub.status === 'Published' ? styles.statusGood : styles.statusWarning}>
                    {pub.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCommittees = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Committee Memberships</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Committee</th>
              <th style={styles.tableHeader}>Role</th>
              <th style={styles.tableHeader}>Meeting Frequency</th>
              <th style={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {facultyData.committees.assigned.map((committee, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{committee.name}</td>
                <td style={styles.tableCell}>
                  <span style={committee.role === 'Chairperson' ? styles.statusGood : styles.statusInfo}>
                    {committee.role}
                  </span>
                </td>
                <td style={styles.tableCell}>{committee.meetings}</td>
                <td style={styles.tableCell}>
                  <span style={styles.statusGood}>Active</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return renderOverview();
      case 'courses': return renderCourses();
      case 'attendance': return renderAttendanceManagement();
      case 'marks': return renderMarksManagement();
      case 'students': return renderStudentManagement();
      case 'timetable': return renderTimetable();
      case 'salary': return renderSalary();
      case 'research': return renderResearch();
      case 'committees': return renderCommittees();
      default: return renderOverview();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.dashboard}>
        {/* Header Section */}
        <div style={styles.header}>
          <div>
            <h2 style={styles.welcomeTitle}>
              Welcome back, {facultyData.profile.name}!
            </h2>
            <p style={{color: '#718096', marginBottom: '15px'}}>
              Faculty ID: {facultyData.profile.id} | {facultyData.profile.department} | {facultyData.profile.designation}
            </p>
            
            <div style={styles.profileGrid}>
              <div style={styles.profileItem}>
                <strong>Qualification</strong><br />{facultyData.profile.qualification}
              </div>
              <div style={styles.profileItem}>
                <strong>Experience</strong><br />{facultyData.profile.experience}
              </div>
              <div style={styles.profileItem}>
                <strong>Research Area</strong><br />{facultyData.profile.researchArea}
              </div>
              <div style={styles.profileItem}>
                <strong>Office</strong><br />{facultyData.profile.office}
              </div>
              <div style={styles.profileItem}>
                <strong>Email</strong><br />{facultyData.profile.email}
              </div>
              <div style={styles.profileItem}>
                <strong>Joining Date</strong><br />{facultyData.profile.joiningDate}
              </div>
            </div>
          </div>
          <button style={styles.logoutBtn} onClick={onLogout}>
            Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div style={styles.tabs}>
          {[
            { id: 'overview', label: '📊 Overview' },
            { id: 'courses', label: '📚 Courses' },
            { id: 'attendance', label: '📅 Attendance' },
            { id: 'marks', label: '📝 Marks' },
            { id: 'students', label: '👥 Students' },
            { id: 'timetable', label: '🕒 Timetable' },
            { id: 'salary', label: '💰 Salary' },
            { id: 'research', label: '🔬 Research' },
            { id: 'committees', label: '🏛️ Committees' }
          ].map(tab => (
            <button
              key={tab.id}
              style={{
                ...styles.tab,
                ...(activeTab === tab.id ? styles.activeTab : {})
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={styles.content}>
          {renderContent()}
        </div>
      </div>  
    </div>
  );
};

export default FacultyDashboard;