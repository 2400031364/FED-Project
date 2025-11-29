import React, { useState } from 'react';

const AdminDashboard = ({ adminId, onLogout }) => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f7fa',
      fontFamily: 'Arial, sans-serif'
    },
    sidebar: {
      width: '280px',
      backgroundColor: '#2c5282',
      color: 'white',
      padding: '20px 0'
    },
    mainContent: {
      flex: 1,
      padding: '20px',
      overflowY: 'auto'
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
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
      marginBottom: '20px'
    },
    card: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
      borderLeft: '4px solid #2c5282'
    },
    cardHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '10px',
      color: '#2d3748'
    },
    cardDescription: {
      color: '#718096',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    logoutBtn: {
      backgroundColor: '#e53e3e',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'background-color 0.2s'
    },
    sidebarHeader: {
      padding: '0 20px 20px',
      borderBottom: '1px solid #4a90e2',
      marginBottom: '20px'
    },
    menuItem: {
      padding: '15px 20px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      borderLeft: '3px solid transparent',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    activeMenuItem: {
      backgroundColor: '#4a90e2',
      borderLeft: '3px solid #ffffff'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      textAlign: 'center'
    },
    statNumber: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#2c5282',
      margin: '10px 0'
    },
    statLabel: {
      color: '#718096',
      fontSize: '14px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: 'white',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    tableHeader: {
      backgroundColor: '#2c5282',
      color: 'white',
      padding: '15px',
      textAlign: 'left',
      fontWeight: '600'
    },
    tableCell: {
      padding: '15px',
      borderBottom: '1px solid #e2e8f0',
      textAlign: 'left'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '600'
    },
    statusSuccess: {
      backgroundColor: '#f0fff4',
      color: '#38a169'
    },
    statusWarning: {
      backgroundColor: '#fffbeb',
      color: '#d69e2e'
    },
    statusError: {
      backgroundColor: '#fed7d7',
      color: '#e53e3e'
    }
  };

  const adminModules = [
    {
      id: 'dashboard',
      title: '📊 Dashboard',
      description: 'Overview of system statistics and activities'
    },
    {
      id: 'student-management',
      title: '👨‍🎓 Student Management',
      description: 'Manage student records, admissions, and profiles'
    },
    {
      id: 'faculty-management',
      title: '👨‍🏫 Faculty Management',
      description: 'Manage faculty profiles, assignments, and schedules'
    },
    {
      id: 'academics',
      title: '📚 Academics',
      description: 'Course management, curriculum, and academic planning'
    },
    {
      id: 'attendance',
      title: '📅 Attendance System',
      description: 'Monitor and manage student and faculty attendance'
    },
    {
      id: 'examination',
      title: '📝 Examination',
      description: 'Exam scheduling, hall tickets, and result processing'
    },
    {
      id: 'finance',
      title: '💰 Finance & Fees',
      description: 'Fee structure, payments, and financial reports'
    },
    {
      id: 'hostel',
      title: '🏠 Hostel Management',
      description: 'Room allocation, mess management, and hostel fees'
    },
    {
      id: 'library',
      title: '📖 Library Management',
      description: 'Book inventory, issue/return, and digital resources'
    },
    {
      id: 'placement',
      title: '💼 Placement Cell',
      description: 'Company registrations, placements, and training'
    },
    {
      id: 'transport',
      title: '🚌 Transport',
      description: 'Vehicle management, routes, and transport fees'
    },
    {
      id: 'inventory',
      title: '📦 Inventory',
      description: 'Asset management and inventory tracking'
    },
    {
      id: 'reports',
      title: '📈 Reports & Analytics',
      description: 'Generate comprehensive reports and analytics'
    },
    {
      id: 'settings',
      title: '⚙️ System Settings',
      description: 'Configure system parameters and user permissions'
    }
  ];

  const systemStats = {
    students: {
      total: 2850,
      newThisMonth: 45,
      percentageChange: '+2.5%'
    },
    faculty: {
      total: 156,
      available: 142,
      onLeave: 14
    },
    courses: {
      active: 78,
      departments: 12,
      upcoming: 5
    },
    finance: {
      revenue: '₹1.2Cr',
      pending: '₹15.2L',
      collected: '₹1.05Cr'
    },
    attendance: {
      average: '94.2%',
      lowAttendance: 45,
      improvement: '+1.8%'
    },
    placement: {
      placed: 320,
      companies: 45,
      averagePackage: '₹8.5L'
    }
  };

  const recentActivities = [
    { action: 'New student admission', user: 'John Doe', time: '2 hours ago', status: 'completed' },
    { action: 'Fee payment received', user: 'Alice Johnson', time: '4 hours ago', status: 'completed' },
    { action: 'Exam schedule published', user: 'Dr. Robert Brown', time: '1 day ago', status: 'completed' },
    { action: 'Library book overdue', user: 'Mike Wilson', time: '1 day ago', status: 'pending' },
    { action: 'Hostel room allocation', user: 'Sarah Miller', time: '2 days ago', status: 'completed' }
  ];

  const pendingApprovals = [
    { type: 'Leave Application', count: 12, department: 'Faculty' },
    { type: 'Fee Concession', count: 8, department: 'Finance' },
    { type: 'Book Purchase', count: 5, department: 'Library' },
    { type: 'Room Change', count: 3, department: 'Hostel' },
    { type: 'Certificate Request', count: 15, department: 'Administration' }
  ];

  const renderDashboard = () => (
    <div>
      {/* Quick Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Students</div>
          <div style={styles.statNumber}>{systemStats.students.total.toLocaleString()}</div>
          <div style={{color: '#38a169', fontSize: '12px'}}>
            +{systemStats.students.newThisMonth} this month
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Faculty Members</div>
          <div style={styles.statNumber}>{systemStats.faculty.total}</div>
          <div style={{color: '#d69e2e', fontSize: '12px'}}>
            {systemStats.faculty.onLeave} on leave
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Active Courses</div>
          <div style={styles.statNumber}>{systemStats.courses.active}</div>
          <div style={{color: '#3182ce', fontSize: '12px'}}>
            {systemStats.courses.upcoming} new courses
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Revenue</div>
          <div style={styles.statNumber}>{systemStats.finance.revenue}</div>
          <div style={{color: '#e53e3e', fontSize: '12px'}}>
            {systemStats.finance.pending} pending
          </div>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Recent Activities */}
        <div style={{...styles.card, gridColumn: 'span 2'}}>
          <h3 style={styles.cardTitle}>Recent Activities</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Action</th>
                <th style={styles.tableHeader}>User</th>
                <th style={styles.tableHeader}>Time</th>
                <th style={styles.tableHeader}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentActivities.map((activity, index) => (
                <tr key={index}>
                  <td style={styles.tableCell}>{activity.action}</td>
                  <td style={styles.tableCell}>{activity.user}</td>
                  <td style={styles.tableCell}>{activity.time}</td>
                  <td style={styles.tableCell}>
                    <span style={{
                      ...styles.statusBadge,
                      ...(activity.status === 'completed' ? styles.statusSuccess : styles.statusWarning)
                    }}>
                      {activity.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pending Approvals */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Pending Approvals</h3>
          <div style={styles.list}>
            {pendingApprovals.map((approval, index) => (
              <div key={index} style={{
                padding: '12px 0',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{fontWeight: '600'}}>{approval.type}</div>
                  <div style={{fontSize: '12px', color: '#718096'}}>{approval.department}</div>
                </div>
                <span style={{
                  ...styles.statusBadge,
                  ...styles.statusError
                }}>
                  {approval.count} pending
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Health */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>System Health & Performance</h3>
        <div style={styles.grid}>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Server Uptime</div>
            <div style={styles.statNumber}>99.8%</div>
            <div style={{color: '#38a169', fontSize: '12px'}}>Optimal</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Database Size</div>
            <div style={styles.statNumber}>4.2 GB</div>
            <div style={{color: '#d69e2e', fontSize: '12px'}}>75% used</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Active Users</div>
            <div style={styles.statNumber}>243</div>
            <div style={{color: '#3182ce', fontSize: '12px'}}>Currently online</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Response Time</div>
            <div style={styles.statNumber}>128ms</div>
            <div style={{color: '#38a169', fontSize: '12px'}}>Excellent</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudentManagement = () => (
    <div>
      <h2>Student Management</h2>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Student Admissions</h3>
          <p style={styles.cardDescription}>Manage new student registrations and admission process</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Student Records</h3>
          <p style={styles.cardDescription}>View and update student profiles and academic records</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Bulk Operations</h3>
          <p style={styles.cardDescription}>Perform bulk updates and data management operations</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Reports & Analytics</h3>
          <p style={styles.cardDescription}>Generate student-related reports and analytics</p>
        </div>
      </div>
    </div>
  );

  const renderFacultyManagement = () => (
    <div>
      <h2>Faculty Management</h2>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Faculty Profiles</h3>
          <p style={styles.cardDescription}>Manage faculty information and employment details</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Attendance & Leave</h3>
          <p style={styles.cardDescription}>Track faculty attendance and leave applications</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Workload Management</h3>
          <p style={styles.cardDescription}>Assign courses and manage teaching schedules</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Performance Reviews</h3>
          <p style={styles.cardDescription}>Conduct faculty performance evaluations</p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeSection) {
      case 'dashboard': return renderDashboard();
      case 'student-management': return renderStudentManagement();
      case 'faculty-management': return renderFacultyManagement();
      default: return renderDashboard();
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h2>University ERP</h2>
          <p style={{color: '#cbd5e0', fontSize: '14px'}}>Administrator Panel</p>
        </div>
        
        <div>
          {adminModules.map(module => (
            <div
              key={module.id}
              style={{
                ...styles.menuItem,
                ...(activeSection === module.id ? styles.activeMenuItem : {})
              }}
              onClick={() => setActiveSection(module.id)}
            >
              <span>{module.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <div>
            <h1>Welcome, Administrator!</h1>
            <p style={{color: '#718096'}}>Admin ID: {adminId} | Last login: Today, 09:30 AM</p>
          </div>
          <button 
            style={styles.logoutBtn}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c53030'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#e53e3e'}
            onClick={onLogout}
          >
            Logout
          </button>
        </div>

        {renderContent()}

        {/* Admin Tools Grid */}
        {activeSection === 'dashboard' && (
          <div style={{marginTop: '30px'}}>
            <h2 style={{marginBottom: '20px'}}>Quick Access</h2>
            <div style={styles.grid}>
              {adminModules.slice(1).map((module, index) => (
                <div
                  key={module.id}
                  style={{
                    ...styles.card,
                    ...styles.cardHover
                  }}
                  onClick={() => setActiveSection(module.id)}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={styles.cardTitle}>{module.title}</div>
                  <div style={styles.cardDescription}>{module.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;