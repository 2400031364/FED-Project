import React from 'react';

const Help = ({ onBack }) => {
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
    faqSection: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    faqItem: {
      backgroundColor: 'white',
      marginBottom: '15px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden'
    },
    faqQuestion: {
      padding: '20px',
      backgroundColor: '#2c5282',
      color: 'white',
      fontSize: '18px',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    faqAnswer: {
      padding: '20px',
      backgroundColor: 'white',
      color: '#4a5568',
      lineHeight: '1.6'
    },
    supportSection: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      marginTop: '40px',
      textAlign: 'center'
    },
    supportTitle: {
      fontSize: '24px',
      color: '#2d3748',
      marginBottom: '20px'
    }
  };

  const faqs = [
    {
      question: "How do I apply for admission?",
      answer: "You can apply for admission through our online portal by filling out the application form, uploading required documents, and paying the application fee. Alternatively, you can visit any of our campus locations for offline application."
    },
    {
      question: "What are the eligibility criteria for engineering programs?",
      answer: "For B.Tech programs, candidates must have passed 10+2 with Physics, Chemistry, and Mathematics with minimum 50% marks. For M.Tech, a relevant B.Tech degree with minimum 60% marks is required."
    },
    {
      question: "How can I check my application status?",
      answer: "You can check your application status by logging into your student portal using your application ID and password. You will receive regular updates via email and SMS."
    },
    {
      question: "What scholarship opportunities are available?",
      answer: "We offer various scholarships including merit-based scholarships, sports scholarships, fee waiver for economically backward students, and special scholarships for girl students. Details are available on our website."
    },
    {
      question: "How do I access the online learning portal?",
      answer: "Once you are enrolled, you will receive login credentials for our LMS (Learning Management System). You can access it through our university website or mobile app."
    },
    {
      question: "What is the hostel facility like?",
      answer: "We provide separate hostel facilities for boys and girls with AC and non-AC options. Hostels include Wi-Fi, recreational facilities, 24/7 security, and hygienic food services."
    }
  ];

  return (
    <div style={styles.container}>
      <button style={styles.backButton} onClick={onBack}>
        ← Back to Home
      </button>
      
      <h1 style={styles.title}>Help & Support</h1>
      <p style={styles.subtitle}>
        Find answers to frequently asked questions and get support
      </p>

      <div style={styles.faqSection}>
        {faqs.map((faq, index) => (
          <div key={index} style={styles.faqItem}>
            <div style={styles.faqQuestion}>
              {faq.question}
              <span>▼</span>
            </div>
            <div style={styles.faqAnswer}>
              {faq.answer}
            </div>
          </div>
        ))}
      </div>

      <div style={styles.supportSection}>
        <h2 style={styles.supportTitle}>Need More Help?</h2>
        <p style={{color: '#718096', marginBottom: '20px'}}>
          Our support team is here to help you with any questions or issues you might have.
        </p>
        <div style={{display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap'}}>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <h4>📞 Call Support</h4>
            <p>1800-123-HELP</p>
          </div>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <h4>📧 Email Support</h4>
            <p>support@kluniversity.in</p>
          </div>
          <div style={{padding: '15px', backgroundColor: '#f0f9ff', borderRadius: '8px'}}>
            <h4>💬 Live Chat</h4>
            <p>Available 9AM-6PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;