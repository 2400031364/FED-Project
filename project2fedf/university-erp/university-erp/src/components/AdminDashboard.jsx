import React from 'react';

const AdminDashboard = ({ adminId, onLogout }) => {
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
      transition: 'transform 0.2s'
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '10px',
      color: '#2d3748'
    },
    cardDescription: {
      color: '#718096',
      fontSize: '14px'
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

  const adminTools = [
    {
      title: 'User Management',
      description: 'Manage students, faculty, and administrators'
    },
    {
      title: 'Course Management',
      description: 'Create and manage courses and curriculum'
    },
    {
      title: 'Fee Management',
      description: 'Manage fee structure and payments'
    },
    {
      title: 'Attendance System',
      description: 'Monitor and manage attendance records'
    },
    {
      title: 'Result Management',
      description: 'Publish and manage student results'
    },
    {
      title: 'System Settings',
      description: 'Configure system-wide settings'
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Administrator Dashboard - ID: {adminId}</h1>
        <button style={styles.logoutBtn} onClick={onLogout}>
          Logout
        </button>
      </div>

      <div style={styles.grid}>
        {adminTools.map((tool, index) => (
          <div key={index} style={styles.card}>
            <div style={styles.cardTitle}>{tool.title}</div>
            <div style={styles.cardDescription}>{tool.description}</div>
          </div>
        ))}
      </div>

      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h3>Quick Stats</h3>
        <div style={{display: 'flex', gap: '20px', flexWrap: 'wrap'}}>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <strong>Total Students:</strong> 1,248
          </div>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <strong>Total Faculty:</strong> 84
          </div>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <strong>Active Courses:</strong> 42
          </div>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <strong>Pending Fees:</strong> ₹2,84,500
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;