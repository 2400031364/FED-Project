import React from 'react';

const Programmes = ({ onBack }) => {
  const styles = {
    container: {
      padding: '40px',
      backgroundColor: '#f5f7fa',
      minHeight: 'calc(100vh - 120px)'
    },
    backButton: {
      backgroundColor: '#718096',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      marginBottom: '30px',
      fontSize: '14px'
    },
    title: {
      fontSize: '32px',
      color: '#2d3748',
      marginBottom: '20px',
      textAlign: 'center'
    },
    subtitle: {
      fontSize: '18px',
      color: '#718096',
      textAlign: 'center',
      marginBottom: '40px'
    },
    programmesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      marginBottom: '50px'
    },
    programmeCard: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s'
    },
    programmeTitle: {
      fontSize: '20px',
      color: '#2c5282',
      marginBottom: '15px',
      fontWeight: '600'
    },
    programmeList: {
      listStyle: 'none',
      padding: 0,
      marginBottom: '20px'
    },
    programmeItem: {
      padding: '8px 0',
      borderBottom: '1px solid #e2e8f0',
      color: '#4a5568'
    },
    placementsSection: {
      backgroundColor: 'white',
      padding: '40px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      marginTop: '30px'
    },
    placementsTitle: {
      fontSize: '24px',
      color: '#2d3748',
      marginBottom: '20px',
      textAlign: 'center'
    },
    companiesGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '15px',
      justifyContent: 'center'
    },
    companyTag: {
      backgroundColor: '#e2e8f0',
      padding: '10px 20px',
      borderRadius: '20px',
      fontSize: '14px',
      color: '#4a5568'
    }
  };

  const programmes = {
    'Engineering': [
      'Computer Science & Engineering',
      'Electronics & Communication',
      'Mechanical Engineering',
      'Civil Engineering',
      'Artificial Intelligence & Machine Learning',
      'Data Science'
    ],
    'Management': [
      'MBA - Finance',
      'MBA - Marketing',
      'MBA - Human Resources',
      'MBA - Operations',
      'BBA'
    ],
    'Science & Arts': [
      'B.Sc Computer Science',
      'B.Sc Mathematics',
      'B.A English Literature',
      'B.Com',
      'M.Sc Data Science'
    ],
    'Pharmacy': [
      'B.Pharmacy',
      'M.Pharmacy',
      'Pharmaceutical Chemistry',
      'Pharmacology'
    ]
  };

  const topCompanies = [
    'Google', 'Microsoft', 'Amazon', 'Infosys', 'TCS', 'Wipro', 
    'Accenture', 'IBM', 'Cognizant', 'Capgemini', 'Deloitte', 
    'PwC', 'KPMG', 'EY', 'HCL', 'Tech Mahindra'
  ];

  return (
    <div style={styles.container}>
      <button style={styles.backButton} onClick={onBack}>
        ← Back to Home
      </button>
      
      <h1 style={styles.title}>Academic Programmes</h1>
      <p style={styles.subtitle}>
        Explore our diverse range of undergraduate, postgraduate, and doctoral programmes
      </p>

      <div style={styles.programmesGrid}>
        {Object.entries(programmes).map(([category, courses]) => (
          <div key={category} style={styles.programmeCard}>
            <h3 style={styles.programmeTitle}>{category}</h3>
            <ul style={styles.programmeList}>
              {courses.map((course, index) => (
                <li key={index} style={styles.programmeItem}>{course}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={styles.placementsSection}>
        <h2 style={styles.placementsTitle}>Placements & Career Opportunities</h2>
        <p style={{textAlign: 'center', color: '#718096', marginBottom: '30px'}}>
          Our students have been placed in top companies with excellent packages
        </p>
        
        <div style={styles.companiesGrid}>
          {topCompanies.map((company, index) => (
            <div key={index} style={styles.companyTag}>{company}</div>
          ))}
        </div>
        
        <div style={{textAlign: 'center', marginTop: '30px', color: '#4a5568'}}>
          <p><strong>Average Package:</strong> ₹8.5 LPA</p>
          <p><strong>Highest Package:</strong> ₹45 LPA</p>
          <p><strong>Placement Rate:</strong> 92%</p>
        </div>
      </div>
    </div>
  );
};

export default Programmes;