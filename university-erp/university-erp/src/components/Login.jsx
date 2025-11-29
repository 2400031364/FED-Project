import React, { useState } from 'react';

const Login = ({ onLoginSuccess, onBack }) => {
  const [loginType, setLoginType] = useState(null);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [generatedCaptcha, setGeneratedCaptcha] = useState(generateCaptcha());
  const [loading, setLoading] = useState(false);

  // Sample data - replace this with your actual sample data
  const sampleUsers = {
    student: [
      {
        id: '2023001001',
        password: 'password',
        type: 'student',
        name: 'John Doe',
        branch: 'Computer Science Engineering',
        semester: '3rd Semester',
        email: 'john.doe@kluniversity.in',
        phone: '+91 9876543210',
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
      },
      {
        id: '2023001002',
        password: 'password',
        type: 'student',
        name: 'Jane Smith',
        branch: 'Electronics Engineering',
        semester: '2nd Semester',
        email: 'jane.smith@kluniversity.in',
        phone: '+91 9876543211',
        profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
      }
    ],
    faculty: [
      {
        id: '10001',
        password: 'password',
        type: 'faculty',
        name: 'Dr. Robert Brown',
        department: 'Computer Science',
        email: 'robert.brown@kluniversity.in',
        phone: '+91 9876543212',
        profileImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
      },
      {
        id: '10002',
        password: 'password',
        type: 'faculty',
        name: 'Dr. Alice Green',
        department: 'Mathematics',
        email: 'alice.green@kluniversity.in',
        phone: '+91 9876543213',
        profileImage: 'https://images.unsplash.com/photo-1551836026-d5c88ac5d691?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
      }
    ],
    administrator: [
      {
        id: '50001',
        password: 'password',
        type: 'administrator',
        name: 'Admin User',
        role: 'System Administrator',
        email: 'admin@kluniversity.in',
        phone: '+91 9876543214',
        profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
      },
      {
        id: '50002',
        password: 'password',
        type: 'administrator',
        name: 'Super Admin',
        role: 'Head Administrator',
        email: 'super.admin@kluniversity.in',
        phone: '+91 9876543215',
        profileImage: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
      }
    ]
  };

  // Sample data for student details
  const sampleStudentData = {
    '2023001001': {
      profile: {
        name: 'John Doe',
        id: '2023001001',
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
    },
    '2023001002': {
      profile: {
        name: 'Jane Smith',
        id: '2023001002',
        branch: 'Electronics Engineering',
        semester: '2nd Semester',
        email: 'jane.smith@kluniversity.in',
        phone: '+91 9876543211'
      },
      academics: {
        cgpa: '8.2',
        attendance: '88%',
        currentCourses: [
          { code: 'ECE201', name: 'Digital Electronics', credits: 4, grade: 'B+' },
          { code: 'ECE202', name: 'Signals & Systems', credits: 3, grade: 'A-' },
          { code: 'MAT202', name: 'Calculus II', credits: 4, grade: 'B' }
        ],
        upcomingExams: [
          { subject: 'Digital Electronics', date: '2024-12-16', time: '9:00 AM' },
          { subject: 'Signals & Systems', date: '2024-12-19', time: '2:00 PM' }
        ]
      }
    }
  };

  // Sample data for faculty details
  const sampleFacultyData = {
    '10001': {
      courses: [
        { course_id: 1, course_code: 'CSE301', course_name: 'Data Structures', credits: 4, department: 'Computer Science' },
        { course_id: 2, course_code: 'CSE302', course_name: 'Database Systems', credits: 3, department: 'Computer Science' }
      ],
      students: [
        { id: '2023001001', name: 'John Doe', attendance: '92%', grade: 'A' },
        { id: '2023001002', name: 'Jane Smith', attendance: '88%', grade: 'A-' }
      ]
    }
  };

  // Sample data for admin details
  const sampleAdminData = {
    '50001': {
      stats: {
        totalStudents: 1248,
        totalFaculty: 84,
        activeCourses: 42,
        pendingFees: '₹2,84,500'
      }
    }
  };

  function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
  }

  const refreshCaptcha = () => {
    setGeneratedCaptcha(generateCaptcha());
    setCaptcha('');
  };

  const handleLoginTypeSelect = (type) => {
    setLoginType(type);
    setUserId('');
    setPassword('');
    setCaptcha('');
    refreshCaptcha();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Validation
    if (!userId || !password || !captcha) {
      alert('Please fill all required fields');
      setLoading(false);
      return;
    }

    if (captcha !== generatedCaptcha) {
      alert('Invalid CAPTCHA! Please try again.');
      refreshCaptcha();
      setLoading(false);
      return;
    }

    // Validate formats
    if (loginType === 'student' && (!/^\d{10}$/.test(userId))) {
      alert('Student ID must be exactly 10 digits');
      setLoading(false);
      return;
    }

    if ((loginType === 'faculty' || loginType === 'administrator') && (!/^\d{5}$/.test(userId))) {
      alert(`${loginType.charAt(0).toUpperCase() + loginType.slice(1)} ID must be exactly 5 digits`);
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      alert('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    // Check against sample data
    const users = sampleUsers[loginType];
    const user = users.find(u => u.id === userId && u.password === password);

    if (user) {
      // Add additional data based on user type
      let userData = { ...user };
      
      if (loginType === 'student') {
        userData.studentDetails = sampleStudentData[userId] || {};
      } else if (loginType === 'faculty') {
        userData.facultyDetails = sampleFacultyData[userId] || {};
      } else if (loginType === 'administrator') {
        userData.adminDetails = sampleAdminData[userId] || {};
      }

      onLoginSuccess(userData);
    } else {
      alert('Invalid credentials! Please check your ID and password.');
      refreshCaptcha();
    }
    
    setLoading(false);
  };

  const handleBack = () => {
    setLoginType(null);
    setUserId('');
    setPassword('');
    setCaptcha('');
    refreshCaptcha();
  };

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
      fontSize: '14px'
    },
    loginCard: {
      backgroundColor: 'white',
      padding: '40px',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      maxWidth: '500px',
      width: '100%'
    },
    title: {
      fontSize: '28px',
      color: '#2d3748',
      marginBottom: '10px',
      textAlign: 'center'
    },
    subtitle: {
      fontSize: '16px',
      color: '#718096',
      marginBottom: '30px',
      textAlign: 'center'
    },
    loginOptions: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '15px',
      marginBottom: '30px'
    },
    loginOption: {
      flex: 1,
      padding: '20px',
      border: '2px solid #e2e8f0',
      borderRadius: '10px',
      cursor: 'pointer',
      textAlign: 'center',
      backgroundColor: 'white',
      transition: 'all 0.3s'
    },
    form: {
      marginTop: '20px'
    },
    formGroup: {
      marginBottom: '25px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '500',
      color: '#4a5568'
    },
    input: {
      width: '100%',
      padding: '12px 15px',
      border: '1px solid #e2e8f0',
      borderRadius: '5px',
      fontSize: '16px'
    },
    captchaContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px'
    },
    captchaText: {
      padding: '10px',
      backgroundColor: '#f0f0f0',
      borderRadius: '5px',
      fontWeight: 'bold',
      fontSize: '18px',
      minWidth: '120px',
      textAlign: 'center'
    },
    refreshButton: {
      backgroundColor: '#718096',
      color: 'white',
      border: 'none',
      padding: '8px 12px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '12px'
    },
    loginBtn: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#2c5282',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '10px'
    },
    sampleInfo: {
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#f0f9ff',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#4a5568'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        <button style={styles.backButton} onClick={onBack}>
          ← Back to Home
        </button>
        
        <h1 style={styles.title}>
          {loginType ? `${loginType.charAt(0).toUpperCase() + loginType.slice(1)} Login` : 'Select Login Type'}
        </h1>
        <p style={styles.subtitle}>
          {loginType 
            ? `Please enter your ${loginType} credentials` 
            : 'Choose your login type to continue'
          }
        </p>

        {!loginType ? (
          <div style={styles.loginOptions}>
            {['student', 'faculty', 'administrator'].map((type) => (
              <div
                key={type}
                style={styles.loginOption}
                onClick={() => handleLoginTypeSelect(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)} Login
              </div>
            ))}
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>
                {loginType.charAt(0).toUpperCase() + loginType.slice(1)} ID *
              </label>
              <input
                type="text"
                placeholder={
                  loginType === 'student' ? 'Enter 10-digit Student ID' :
                  loginType === 'faculty' ? 'Enter 5-digit Faculty ID' :
                  'Enter 5-digit Admin ID'
                }
                value={userId}
                onChange={(e) => setUserId(e.target.value.replace(/\D/g, ''))}
                required
                style={styles.input}
                maxLength={loginType === 'student' ? 10 : 5}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Password *</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
                minLength="6"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>CAPTCHA *</label>
              <div style={styles.captchaContainer}>
                <div style={styles.captchaText}>{generatedCaptcha}</div>
                <button 
                  type="button" 
                  style={styles.refreshButton}
                  onClick={refreshCaptcha}
                >
                  🔄 Refresh
                </button>
              </div>
              <input
                type="text"
                placeholder="Enter CAPTCHA text"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                required
                style={styles.input}
              />
            </div>

            <button 
              type="submit" 
              style={styles.loginBtn}
              disabled={loading}
            >
              {loading ? 'LOGGING IN...' : `LOGIN AS ${loginType.toUpperCase()}`}
            </button>

            <div style={styles.sampleInfo}>
              <strong>Sample Credentials:</strong><br />
              {loginType === 'student' && (
                <>Student IDs: 2023001001, 2023001002 | Password: password</>
              )}
              {loginType === 'faculty' && (
                <>Faculty IDs: 10001, 10002 | Password: password</>
              )}
              {loginType === 'administrator' && (
                <>Admin IDs: 50001, 50002 | Password: password</>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;