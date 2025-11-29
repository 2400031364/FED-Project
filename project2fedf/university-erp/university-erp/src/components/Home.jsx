import React, { useState } from 'react';
import Programmes from "./Programmes";
import Contact from "./Contact";
import Help from "./Help";
import Branches from "./Branches";
import Login from "./Login";
import StudentDashboard from "./StudentDashboard";
import FacultyDashboard from "./FacultyDashboard";
import AdminDashboard from "./AdminDashboard";

const Home = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const handleLoginSuccess = (userData) => {
    setLoggedInUser(userData);
    if (userData.type === 'student') {
      setCurrentPage('studentDashboard');
    } else if (userData.type === 'faculty') {
      setCurrentPage('facultyDashboard');
    } else if (userData.type === 'administrator') {
      setCurrentPage('adminDashboard');
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setCurrentPage('home');
  };

  const styles = {
    container: {
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f5f7fa'
    },
    header: {
      background: 'linear-gradient(135deg, #1a3a5f 0%, #2c5282 100%)',
      color: 'white',
      padding: '20px 40px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    headerTitle: {
      fontSize: '24px',
      fontWeight: '600'
    },
    nav: {
      display: 'flex',
      alignItems: 'center',
      gap: '30px'
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'color 0.3s'
    },
    loginRegisterBtn: {
      backgroundColor: '#4fd1c5',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'background-color 0.3s'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    profileContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    profileImage: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '2px solid white'
    },
    welcomeText: {
      fontSize: '14px',
      color: 'white',
      fontWeight: '500'
    },
    logoutBtn: {
      backgroundColor: '#e53e3e',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '14px'
    }
  };

  const hoverStyles = {
    navLink: { color: '#4fd1c5' },
    loginRegisterBtn: { backgroundColor: '#38b2ac' },
    logoutBtn: { backgroundColor: '#c53030' }
  };

  // Profile images based on user type and ID
  const getProfileImage = (userType, userId) => {
    const studentImages = {
      '2023001001': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      '2023001002': 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      '2023001003': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
    };

    const facultyImages = {
      '10001': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      '10002': 'https://images.unsplash.com/photo-1551836026-d5c88ac5d691?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      '10003': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
    };

    const adminImages = {
      '50001': 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      '50002': 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      '50003': 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
    };

    if (userType === 'student') return studentImages[userId];
    if (userType === 'faculty') return facultyImages[userId];
    if (userType === 'administrator') return adminImages[userId];
    
    return 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80';
  };

  const getUserDisplayName = (userType) => {
    const names = {
      'student': 'Student',
      'faculty': 'Faculty',
      'administrator': 'Admin'
    };
    return names[userType] || 'User';
  };

  const renderContent = () => {
    switch(currentPage) {
      case 'programmes':
        return <Programmes onBack={() => setCurrentPage('home')} />;
      case 'branches':
        return <Branches onBack={() => setCurrentPage('home')} />;
      case 'contact':
        return <Contact onBack={() => setCurrentPage('home')} />;
      case 'help':
        return <Help onBack={() => setCurrentPage('home')} />;
      case 'login':
        return <Login onLoginSuccess={handleLoginSuccess} onBack={() => setCurrentPage('home')} />;
      case 'studentDashboard':
        return <StudentDashboard studentId={loggedInUser?.id} onLogout={handleLogout} />;
      case 'facultyDashboard':
        return <FacultyDashboard facultyId={loggedInUser?.id} onLogout={handleLogout} />;
      case 'adminDashboard':
        return <AdminDashboard adminId={loggedInUser?.id} onLogout={handleLogout} />;
      default:
        return renderHomePage();
    }
  };

  const renderHomePage = () => (
    <div style={styles.content}>
      {/* Left Panel with Image */}
      <div style={styles.leftPanel}>
        <div style={styles.imageContainer}>
          <img 
            src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
            alt="KL University Campus" 
            style={styles.universityImage}
          />
          <h2 style={{fontSize: '28px', marginBottom: '15px'}}>Welcome to KL University</h2>
          <p style={{fontSize: '16px', lineHeight: '1.6', opacity: '0.9'}}>
            Empowering education through innovative learning solutions. 
            Join our community of learners and educators dedicated to academic excellence.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div style={styles.rightPanel}>
        <div style={styles.homeContent}>
          <h2 style={styles.homeTitle}>Welcome to KL University ERP Portal</h2>
          <p style={styles.homeSubtitle}>
            Discover a world of opportunities with KL University. 
            We offer diverse programs, expert faculty, and state-of-the-art facilities 
            to help you achieve your academic and career goals.
          </p>
          
          <div style={styles.featuresGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🎓</div>
              <h3>Quality Education</h3>
              <p>World-class education with experienced faculty</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🌐</div>
              <h3>Online Learning</h3>
              <p>Flexible learning options for everyone</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📚</div>
              <h3>Rich Resources</h3>
              <p>Access to extensive library and study materials</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🤝</div>
              <h3>Career Support</h3>
              <p>Comprehensive career guidance and placement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Add home page styles
  Object.assign(styles, {
    content: {
      display: 'flex',
      minHeight: 'calc(100vh - 120px)'
    },
    leftPanel: {
      flex: '1',
      background: 'linear-gradient(135deg, #1a3a5f 0%, #2c5282 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      color: 'white'
    },
    imageContainer: {
      textAlign: 'center',
      width: '100%',
      maxWidth: '500px'
    },
    universityImage: {
      width: '100%',
      height: '300px',
      borderRadius: '10px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
      objectFit: 'cover',
      marginBottom: '20px'
    },
    rightPanel: {
      flex: '1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px'
    },
    homeContent: {
      textAlign: 'center',
      maxWidth: '600px'
    },
    homeTitle: {
      fontSize: '36px',
      color: '#2d3748',
      marginBottom: '20px',
      fontWeight: '700'
    },
    homeSubtitle: {
      fontSize: '18px',
      color: '#718096',
      marginBottom: '30px',
      lineHeight: '1.6'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px',
      marginTop: '40px'
    },
    featureCard: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      textAlign: 'center'
    },
    featureIcon: {
      fontSize: '32px',
      color: '#2c5282',
      marginBottom: '10px'
    }
  });

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>
          KL University ERP Portal
        </h1>
        
        {/* Show navigation only when NOT logged in */}
        {!loggedInUser ? (
          <nav style={styles.nav}>
            <a 
              style={styles.navLink} 
              onClick={() => handleNavigation('home')}
              onMouseEnter={(e) => e.target.style.color = hoverStyles.navLink.color} 
              onMouseLeave={(e) => e.target.style.color = styles.navLink.color}
            >
              Home
            </a>
            <a 
              style={styles.navLink} 
              onClick={() => handleNavigation('programmes')}
              onMouseEnter={(e) => e.target.style.color = hoverStyles.navLink.color} 
              onMouseLeave={(e) => e.target.style.color = styles.navLink.color}
            >
              Programmes
            </a>
            <a 
              style={styles.navLink} 
              onClick={() => handleNavigation('branches')}
              onMouseEnter={(e) => e.target.style.color = hoverStyles.navLink.color} 
              onMouseLeave={(e) => e.target.style.color = styles.navLink.color}
            >
              Branches
            </a>
            <a 
              style={styles.navLink} 
              onClick={() => handleNavigation('contact')}
              onMouseEnter={(e) => e.target.style.color = hoverStyles.navLink.color} 
              onMouseLeave={(e) => e.target.style.color = styles.navLink.color}
            >
              Contact Us
            </a>
            <a 
              style={styles.navLink} 
              onClick={() => handleNavigation('help')}
              onMouseEnter={(e) => e.target.style.color = hoverStyles.navLink.color} 
              onMouseLeave={(e) => e.target.style.color = styles.navLink.color}
            >
              About
            </a>
            <button 
              style={styles.loginRegisterBtn}
              onClick={() => handleNavigation('login')}
              onMouseEnter={(e) => e.target.style.backgroundColor = hoverStyles.loginRegisterBtn.backgroundColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = styles.loginRegisterBtn.backgroundColor}
            >
              LOGIN/REGISTER
            </button>
          </nav>
        ) : (
          /* Show user info with profile image and logout when logged in */
          <div style={styles.userInfo}>
            <div style={styles.profileContainer}>
              <img 
                src={getProfileImage(loggedInUser.type, loggedInUser.id)} 
                alt={`${getUserDisplayName(loggedInUser.type)} Profile`}
                style={styles.profileImage}
              />
              <span style={styles.welcomeText}>
                Hello, {getUserDisplayName(loggedInUser.type)} ID: {loggedInUser.id}
              </span>
            </div>
            <button 
              style={styles.logoutBtn}
              onClick={handleLogout}
              onMouseEnter={(e) => e.target.style.backgroundColor = hoverStyles.logoutBtn.backgroundColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = styles.logoutBtn.backgroundColor}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
};

export default Home;