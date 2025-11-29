import React, { useState, useRef } from 'react';

const Login = ({ onLoginSuccess, onBack }) => {
  const [loginType, setLoginType] = useState(null);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [generatedCaptcha, setGeneratedCaptcha] = useState(generateCaptcha());
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);

  // Add the missing functions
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
    setMfaCode('');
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

    if (loginType === 'faculty' && (!mfaCode || !/^\d{6}$/.test(mfaCode))) {
      alert('MFA code must be exactly 6 digits');
      setLoading(false);
      return;
    }

    try {
      // Call backend API
      const response = await fetch('http://localhost:3000/api/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    userType: loginType,
    userId: userId,
    password: password,
    mfaCode: mfaCode
  })
});

      const result = await response.json();

      if (result.success) {
        onLoginSuccess(result.user);
      } else {
        alert(result.message);
        refreshCaptcha();
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Network error. Please check if backend server is running.');
      refreshCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setLoginType(null);
    setUserId('');
    setPassword('');
    setCaptcha('');
    setMfaCode('');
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

            {loginType === 'faculty' && (
              <div style={styles.formGroup}>
                <label style={styles.label}>MFA Code *</label>
                <input
                  type="text"
                  placeholder="Enter 6-digit MFA code"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                  required
                  style={styles.input}
                  maxLength="6"
                />
              </div>
            )}

            <button 
              type="submit" 
              style={styles.loginBtn}
              disabled={loading}
            >
              {loading ? 'LOGGING IN...' : `LOGIN AS ${loginType.toUpperCase()}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;