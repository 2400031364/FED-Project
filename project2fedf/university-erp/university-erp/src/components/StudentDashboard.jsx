import React, { useState } from 'react';

const StudentDashboard = ({ studentId, onLogout }) => {
  const [activeTab, setActiveTab] = useState('academics');

  const studentData = {
    profile: {
      name: 'John Doe',
      id: studentId,
      branch: 'Computer Science Engineering',
      semester: '3rd Semester',
      email: 'john.doe@kluniversity.in',
      phone: '+91 9876543210'
    },
    academics: {
      cgpa: '8.7',
      attendance: '92%',
      currentCourses: [
        { code: 'CSE301', name: 'Data Structures', credits: 4, grade: 'A' },
        { code: 'CSE302', name: 'Database Systems', credits: 3, grade: 'A-' },
        { code: 'CSE303', name: 'Operating Systems', credits: 4, grade: 'B+' },
        { code: 'MAT301', name: 'Discrete Mathematics', credits: 3, grade: 'A' }
      ],
      upcomingExams: [
        { subject: 'Data Structures', date: '2024-12-15', time: '9:00 AM' },
        { subject: 'Database Systems', date: '2024-12-18', time: '2:00 PM' }
      ]
    },
    hostel: {
      roomNo: 'B-204',
      block: 'B Block',
      warden: 'Dr. Smith',
      wardenContact: '+91 9876543211',
      messDue: '₹2,500',
      roomRent: '₹15,000/semester'
    },
    fees: {
      tuitionFee: '₹75,000',
      hostelFee: '₹45,000',
      libraryFee: '₹2,000',
      totalPaid: '₹1,22,000',
      dueAmount: '₹0',
      nextDue: '2024-12-31'
    }
  };

  const styles = {
    container: {
      minHeight: 'calc(100vh - 120px)',
      backgroundColor: '#f5f7fa',
      fontFamily: 'Arial, sans-serif',
      padding: '0'
    },
    dashboard: {
      padding: '30px'
    },
    welcomeSection: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      marginBottom: '25px'
    },
    welcomeTitle: {
      fontSize: '28px',
      color: '#2d3748',
      marginBottom: '10px'
    },
    profileGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
      gap: '10px',
      marginBottom: '25px',
      flexWrap: 'wrap'
    },
    tab: {
      padding: '12px 25px',
      backgroundColor: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    },
    activeTab: {
      backgroundColor: '#2c5282',
      color: 'white'
    },
    content: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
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
      fontWeight: '600'
    },
    list: {
      listStyle: 'none',
      padding: 0
    },
    listItem: {
      padding: '10px 0',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-between'
    },
    statusGood: {
      color: '#38a169',
      fontWeight: '600'
    },
    statusWarning: {
      color: '#d69e2e',
      fontWeight: '600'
    }
  };

  // ... (keep all the render functions the same as before)

  const renderAcademics = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Academic Summary</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>CGPA:</span>
            <span style={styles.statusGood}>{studentData.academics.cgpa}</span>
          </div>
          <div style={styles.listItem}>
            <span>Attendance:</span>
            <span style={styles.statusGood}>{studentData.academics.attendance}</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Current Courses</h3>
        <ul style={styles.list}>
          {studentData.academics.currentCourses.map((course, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{course.code}</strong><br />
                {course.name} ({course.credits} credits)
              </div>
              <span style={styles.statusGood}>{course.grade}</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Upcoming Exams</h3>
        <ul style={styles.list}>
          {studentData.academics.upcomingExams.map((exam, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{exam.subject}</strong><br />
                {exam.date} at {exam.time}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderHostel = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Hostel Details</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Room Number:</span>
            <span>{studentData.hostel.roomNo}</span>
          </div>
          <div style={styles.listItem}>
            <span>Block:</span>
            <span>{studentData.hostel.block}</span>
          </div>
          <div style={styles.listItem}>
            <span>Warden:</span>
            <span>{studentData.hostel.warden}</span>
          </div>
          <div style={styles.listItem}>
            <span>Warden Contact:</span>
            <span>{studentData.hostel.wardenContact}</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Fee Details</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Room Rent:</span>
            <span>{studentData.hostel.roomRent}</span>
          </div>
          <div style={styles.listItem}>
            <span>Mess Due:</span>
            <span style={styles.statusWarning}>{studentData.hostel.messDue}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFees = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Fee Structure</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Tuition Fee:</span>
            <span>{studentData.fees.tuitionFee}</span>
          </div>
          <div style={styles.listItem}>
            <span>Hostel Fee:</span>
            <span>{studentData.fees.hostelFee}</span>
          </div>
          <div style={styles.listItem}>
            <span>Library Fee:</span>
            <span>{studentData.fees.libraryFee}</span>
          </div>
          <div style={styles.listItem}>
            <span>Total Paid:</span>
            <span style={styles.statusGood}>{studentData.fees.totalPaid}</span>
          </div>
          <div style={styles.listItem}>
            <span>Due Amount:</span>
            <span style={styles.statusGood}>{studentData.fees.dueAmount}</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Payment Information</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Next Due Date:</span>
            <span style={styles.statusWarning}>{studentData.fees.nextDue}</span>
          </div>
          <div style={styles.listItem}>
            <span>Payment Status:</span>
            <span style={styles.statusGood}>All Clear</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'academics':
        return renderAcademics();
      case 'hostel':
        return renderHostel();
      case 'fees':
        return renderFees();
      default:
        return renderAcademics();
    }
  };

  return (
    <div style={styles.container}>
      {/* Dashboard Content - No header here since it's in Home */}
      <div style={styles.dashboard}>
        {/* Welcome Section */}
        <div style={styles.welcomeSection}>
          <h2 style={styles.welcomeTitle}>
            Welcome back, {studentData.profile.name}!
          </h2>
          <p style={{color: '#718096', marginBottom: '15px'}}>
            Here's your academic overview and important updates.
          </p>
          
          <div style={styles.profileGrid}>
            <div style={styles.profileItem}>
              <strong>Student ID:</strong><br />{studentData.profile.id}
            </div>
            <div style={styles.profileItem}>
              <strong>Branch:</strong><br />{studentData.profile.branch}
            </div>
            <div style={styles.profileItem}>
              <strong>Semester:</strong><br />{studentData.profile.semester}
            </div>
            <div style={styles.profileItem}>
              <strong>Email:</strong><br />{studentData.profile.email}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'academics' ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab('academics')}
          >
            📚 Academics
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'hostel' ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab('hostel')}
          >
            🏠 Hostel
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'fees' ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab('fees')}
          >
            💰 Fees & Payments
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;