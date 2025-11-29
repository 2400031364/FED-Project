import React, { useState } from 'react';

const FacultyDashboard = ({ facultyId, onLogout }) => {
  const [activeTab, setActiveTab] = useState('courses');

  const styles = {
    container: {
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      minHeight: 'calc(100vh - 120px)',
      backgroundColor: '#f5f7fa'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    tabs: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px'
    },
    tab: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      backgroundColor: 'white',
      fontWeight: '600',
      transition: 'all 0.3s'
    },
    activeTab: {
      backgroundColor: '#2c5282',
      color: 'white'
    },
    content: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    logoutBtn: {
      backgroundColor: '#e53e3e',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600'
    }
  };

  // Sample courses data (remove the API call for now)
  const sampleCourses = [
    { course_id: 1, course_code: 'CSE301', course_name: 'Data Structures', credits: 4, department: 'Computer Science' },
    { course_id: 2, course_code: 'CSE302', course_name: 'Database Systems', credits: 3, department: 'Computer Science' }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Faculty Dashboard - ID: {facultyId}</h1>
        <button style={styles.logoutBtn} onClick={onLogout}>
          Logout
        </button>
      </div>
      
      <div style={styles.tabs}>
        <button 
          style={{
            ...styles.tab,
            ...(activeTab === 'courses' && styles.activeTab)
          }}
          onClick={() => setActiveTab('courses')}
        >
          My Courses
        </button>
        <button 
          style={{
            ...styles.tab,
            ...(activeTab === 'attendance' && styles.activeTab)
          }}
          onClick={() => setActiveTab('attendance')}
        >
          Attendance
        </button>
        <button 
          style={{
            ...styles.tab,
            ...(activeTab === 'students' && styles.activeTab)
          }}
          onClick={() => setActiveTab('students')}
        >
          Students
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === 'courses' && (
          <div>
            <h3>My Courses</h3>
            {sampleCourses.map(course => (
              <div key={course.course_id} style={{
                padding: '15px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                margin: '10px 0',
                backgroundColor: '#f8fafc'
              }}>
                <strong>{course.course_code}</strong> - {course.course_name}
                <br />
                Credits: {course.credits} | Department: {course.department}
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'attendance' && (
          <div>
            <h3>Attendance Management</h3>
            <p>Attendance management features will be implemented here.</p>
          </div>
        )}
        
        {activeTab === 'students' && (
          <div>
            <h3>Student Management</h3>
            <p>Student management features will be implemented here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;