import React from 'react';

const Contact = ({ onBack }) => {
  const styles = {
    container: {
      padding: '40px',
      backgroundColor: '#f5f7fa',
      minHeight: 'calc(100vh - 120px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    backButton: {
      backgroundColor: '#718096',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      marginBottom: '30px',
      fontSize: '14px',
      position: 'absolute',
      top: '140px',
      left: '40px'
    },
    contactCard: {
      backgroundColor: 'white',
      padding: '50px',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      maxWidth: '600px',
      width: '100%',
      textAlign: 'center'
    },
    title: {
      fontSize: '32px',
      color: '#2d3748',
      marginBottom: '20px'
    },
    subtitle: {
      fontSize: '18px',
      color: '#718096',
      marginBottom: '40px'
    },
    contactInfo: {
      textAlign: 'left',
      marginBottom: '30px'
    },
    contactItem: {
      marginBottom: '20px',
      padding: '20px',
      backgroundColor: '#f0f9ff',
      borderRadius: '8px',
      borderLeft: '4px solid #2c5282'
    },
    contactTitle: {
      fontSize: '18px',
      color: '#2c5282',
      marginBottom: '10px',
      fontWeight: '600'
    },
    contactDetail: {
      fontSize: '16px',
      color: '#4a5568',
      marginBottom: '5px'
    },
    workingHours: {
      backgroundColor: '#f0fff4',
      padding: '20px',
      borderRadius: '8px',
      borderLeft: '4px solid #38a169',
      marginTop: '30px'
    }
  };

  return (
    <div style={styles.container}>
      <button style={styles.backButton} onClick={onBack}>
        ← Back to Home
      </button>
      
      <div style={styles.contactCard}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.subtitle}>
          Get in touch with us for any queries or information
        </p>

        <div style={styles.contactInfo}>
          <div style={styles.contactItem}>
            <h3 style={styles.contactTitle}>📧 Email</h3>
            <p style={styles.contactDetail}>admissions@kluniversity.in</p>
            <p style={styles.contactDetail}>info@kluniversity.in</p>
          </div>

          <div style={styles.contactItem}>
            <h3 style={styles.contactTitle}>📞 Phone</h3>
            <p style={styles.contactDetail}>Toll Free: 1800-123-4567</p>
            <p style={styles.contactDetail}>Main Campus: +91-866-1234567</p>
          </div>

          <div style={styles.contactItem}>
            <h3 style={styles.contactTitle}>📍 Address</h3>
            <p style={styles.contactDetail}>KL University Main Campus</p>
            <p style={styles.contactDetail}>Green Fields, Vaddeswaram</p>
            <p style={styles.contactDetail}>Guntur District, Andhra Pradesh - 522502</p>
          </div>

          <div style={styles.workingHours}>
            <h3 style={{...styles.contactTitle, color: '#38a169'}}>🕒 Working Hours</h3>
            <p style={styles.contactDetail}>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p style={styles.contactDetail}>Saturday: 9:00 AM - 1:00 PM</p>
            <p style={styles.contactDetail}>Sunday: Closed</p>
          </div>
        </div>

        <p style={{color: '#718096', fontSize: '14px', marginTop: '20px'}}>
          For emergency queries, please call our 24/7 helpline: +91-9000000001
        </p>
      </div>
    </div>
  );
};

export default Contact;