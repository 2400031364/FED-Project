import React from 'react';

const Branches = ({ onBack }) => {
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
    branchesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '30px'
    },
    branchCard: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s'
    },
    branchTitle: {
      fontSize: '20px',
      color: '#2c5282',
      marginBottom: '15px',
      fontWeight: '600'
    },
    branchInfo: {
      marginBottom: '15px',
      color: '#4a5568'
    },
    contactInfo: {
      backgroundColor: '#f0f9ff',
      padding: '15px',
      borderRadius: '5px',
      marginTop: '15px'
    }
  };

  const branches = [
    {
      city: 'Hyderabad',
      address: 'KL University Campus, Gachibowli, Hyderabad, Telangana - 500032',
      phone: '+91-40-12345678',
      email: 'hyderabad@kluniversity.in',
      programs: 'Engineering, Management, Pharmacy'
    },
    {
      city: 'Bangalore',
      address: 'KL University Campus, Electronic City, Bangalore, Karnataka - 560100',
      phone: '+91-80-98765432',
      email: 'bangalore@kluniversity.in',
      programs: 'Engineering, Computer Science, Data Science'
    },
    {
      city: 'Mumbai',
      address: 'KL University Campus, Andheri East, Mumbai, Maharashtra - 400069',
      phone: '+91-22-45678901',
      email: 'mumbai@kluniversity.in',
      programs: 'Management, Commerce, Arts'
    },
    {
      city: 'Delhi',
      address: 'KL University Campus, Connaught Place, New Delhi - 110001',
      phone: '+91-11-23456789',
      email: 'delhi@kluniversity.in',
      programs: 'Engineering, Management, Law'
    },
    {
      city: 'Chennai',
      address: 'KL University Campus, T Nagar, Chennai, Tamil Nadu - 600017',
      phone: '+91-44-34567890',
      email: 'chennai@kluniversity.in',
      programs: 'Engineering, Science, Pharmacy'
    },
    {
      city: 'Kolkata',
      address: 'KL University Campus, Salt Lake City, Kolkata, West Bengal - 700091',
      phone: '+91-33-45678912',
      email: 'kolkata@kluniversity.in',
      programs: 'Management, Arts, Commerce'
    }
  ];

  return (
    <div style={styles.container}>
      <button style={styles.backButton} onClick={onBack}>
        ← Back to Home
      </button>
      
      <h1 style={styles.title}>Our Branches Across India</h1>
      <p style={styles.subtitle}>
        KL University has established campuses in major cities across India to provide quality education
      </p>

      <div style={styles.branchesGrid}>
        {branches.map((branch, index) => (
          <div key={index} style={styles.branchCard}>
            <h3 style={styles.branchTitle}>{branch.city} Campus</h3>
            <p style={styles.branchInfo}><strong>Address:</strong> {branch.address}</p>
            <p style={styles.branchInfo}><strong>Programs Offered:</strong> {branch.programs}</p>
            
            <div style={styles.contactInfo}>
              <p><strong>Phone:</strong> {branch.phone}</p>
              <p><strong>Email:</strong> {branch.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Branches;