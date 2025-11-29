import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const StudentDashboard = ({ studentId, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const { data } = useData();

  // Get student data from context or use default data
  const contextStudentData = data.students[studentId];
  
  const defaultStudentData = {
    profile: {
      name: 'John Doe',
      id: studentId,
      branch: 'Computer Science Engineering',
      semester: '3rd Semester',
      email: 'john.doe@kluniversity.in',
      phone: '+91 9876543210',
      section: 'A',
      batch: '2023-2027',
      bloodGroup: 'O+',
      emergencyContact: '+91 9876543219',
      parentName: 'Mr. David Doe',
      parentContact: '+91 9876543218',
      address: '123 Main Street, Hyderabad, Telangana - 500001'
    },
    overview: {
      cgpa: '8.7',
      attendance: '92%',
      creditsCompleted: '78',
      creditsRemaining: '42',
      currentBacklogs: '0',
      totalBacklogs: '0',
      rank: '15/120'
    },
    academics: {
      currentCourses: [
        { 
          code: 'CSE301', 
          name: 'Data Structures and Algorithms', 
          credits: 4, 
          grade: 'A', 
          faculty: 'Dr. Robert Brown',
          schedule: 'Mon, Wed, Fri - 9:00 AM',
          room: 'LT-101',
          type: 'Core'
        },
        { 
          code: 'CSE302', 
          name: 'Database Management Systems', 
          credits: 3, 
          grade: 'A-', 
          faculty: 'Dr. Alice Green',
          schedule: 'Tue, Thu - 11:00 AM',
          room: 'LT-102',
          type: 'Core'
        },
        { 
          code: 'CSE303', 
          name: 'Operating Systems', 
          credits: 4, 
          grade: 'B+', 
          faculty: 'Dr. Mike Johnson',
          schedule: 'Mon, Wed - 2:00 PM',
          room: 'Lab-301',
          type: 'Core'
        },
        { 
          code: 'MAT301', 
          name: 'Discrete Mathematics', 
          credits: 3, 
          grade: 'A', 
          faculty: 'Dr. Sarah Wilson',
          schedule: 'Tue, Thu - 9:00 AM',
          room: 'LT-103',
          type: 'Core'
        },
        { 
          code: 'CSE351', 
          name: 'Web Technologies', 
          credits: 3, 
          grade: 'A', 
          faculty: 'Dr. James Miller',
          schedule: 'Fri - 10:00 AM',
          room: 'Lab-302',
          type: 'Elective'
        },
        { 
          code: 'HUM101', 
          name: 'Professional Communication', 
          credits: 2, 
          grade: 'A+', 
          faculty: 'Dr. Priya Sharma',
          schedule: 'Thu - 3:00 PM',
          room: 'LT-104',
          type: 'Humanities'
        }
      ],
      upcomingExams: [
        { 
          subject: 'Data Structures', 
          date: '2024-12-15', 
          time: '9:00 AM - 12:00 PM', 
          venue: 'Hall A', 
          seatNo: 'A-25',
          importance: 'High'
        },
        { 
          subject: 'Database Systems', 
          date: '2024-12-18', 
          time: '2:00 PM - 5:00 PM', 
          venue: 'Hall B', 
          seatNo: 'B-12',
          importance: 'High'
        },
        { 
          subject: 'Operating Systems', 
          date: '2024-12-20', 
          time: '9:00 AM - 12:00 PM', 
          venue: 'Hall C', 
          seatNo: 'C-08',
          importance: 'Medium'
        },
        { 
          subject: 'Discrete Mathematics', 
          date: '2024-12-22', 
          time: '2:00 PM - 5:00 PM', 
          venue: 'Hall A', 
          seatNo: 'A-30',
          importance: 'Medium'
        }
      ]
    },
    attendance: {
      overall: '92%',
      subjectWise: [
        { subject: 'Data Structures', attended: 45, total: 48, percentage: '94%', trend: '↑' },
        { subject: 'Database Systems', attended: 42, total: 48, percentage: '88%', trend: '→' },
        { subject: 'Operating Systems', attended: 44, total: 48, percentage: '92%', trend: '↑' },
        { subject: 'Discrete Mathematics', attended: 46, total: 48, percentage: '96%', trend: '↑' },
        { subject: 'Web Technologies', attended: 35, total: 36, percentage: '97%', trend: '↑' },
        { subject: 'Professional Communication', attended: 24, total: 24, percentage: '100%', trend: '→' }
      ],
      monthlyTrend: [
        { month: 'Aug', percentage: '89%' },
        { month: 'Sep', percentage: '91%' },
        { month: 'Oct', percentage: '90%' },
        { month: 'Nov', percentage: '92%' },
        { month: 'Dec', percentage: '94%' }
      ]
    },
    internals: {
      marks: [
        { 
          subject: 'Data Structures', 
          internal1: '28/30', 
          internal2: '26/30', 
          assignment: '9/10', 
          quiz: '8/10',
          total: '71/80',
          average: '88.75%'
        },
        { 
          subject: 'Database Systems', 
          internal1: '25/30', 
          internal2: '27/30', 
          assignment: '8/10', 
          quiz: '9/10',
          total: '69/80',
          average: '86.25%'
        },
        { 
          subject: 'Operating Systems', 
          internal1: '24/30', 
          internal2: '25/30', 
          assignment: '9/10', 
          quiz: '8/10',
          total: '66/80',
          average: '82.50%'
        },
        { 
          subject: 'Discrete Mathematics', 
          internal1: '29/30', 
          internal2: '28/30', 
          assignment: '10/10', 
          quiz: '9/10',
          total: '76/80',
          average: '95.00%'
        }
      ],
      upcomingAssessments: [
        { subject: 'Web Technologies', type: 'Project Submission', dueDate: '2024-12-25', weightage: '15%' },
        { subject: 'Professional Communication', type: 'Presentation', dueDate: '2024-12-28', weightage: '10%' }
      ]
    },
    results: {
      semesterResults: [
        { semester: '1st', sgpa: '8.5', cgpa: '8.5', backlogs: '0', rank: '18/150' },
        { semester: '2nd', sgpa: '8.8', cgpa: '8.65', backlogs: '0', rank: '16/148' },
        { semester: '3rd', sgpa: '8.7', cgpa: '8.7', backlogs: '0', rank: '15/145' }
      ],
      endSemResults: [
        { subject: 'Data Structures', credits: 4, grade: 'A', gradePoints: '9.0', marks: '85/100' },
        { subject: 'Database Systems', credits: 3, grade: 'A-', gradePoints: '8.0', marks: '82/100' },
        { subject: 'Operating Systems', credits: 4, grade: 'B+', gradePoints: '7.5', marks: '78/100' },
        { subject: 'Discrete Mathematics', credits: 3, grade: 'A', gradePoints: '9.0', marks: '88/100' },
        { subject: 'Web Technologies', credits: 3, grade: 'A', gradePoints: '9.0', marks: '86/100' },
        { subject: 'Professional Communication', credits: 2, grade: 'A+', gradePoints: '10.0', marks: '92/100' }
      ]
    },
    timetable: {
      schedule: [
        { 
          day: 'Monday', 
          slots: [
            { time: '9:00-10:00', subject: 'Data Structures Lab', faculty: 'Dr. Robert Brown', room: 'Lab-101', type: 'Lab' },
            { time: '10:00-11:00', subject: 'Database Systems', faculty: 'Dr. Alice Green', room: 'LT-102', type: 'Lecture' },
            { time: '11:00-12:00', subject: 'Operating Systems', faculty: 'Dr. Mike Johnson', room: 'LT-103', type: 'Lecture' },
            { time: '2:00-3:00', subject: 'Mathematics', faculty: 'Dr. Sarah Wilson', room: 'LT-104', type: 'Tutorial' },
            { time: '3:00-4:00', subject: 'Data Structures', faculty: 'Dr. Robert Brown', room: 'LT-101', type: 'Lecture' }
          ] 
        },
        { 
          day: 'Tuesday', 
          slots: [
            { time: '9:00-10:00', subject: 'Operating Systems Lab', faculty: 'Dr. Mike Johnson', room: 'Lab-301', type: 'Lab' },
            { time: '10:00-11:00', subject: 'Data Structures', faculty: 'Dr. Robert Brown', room: 'LT-101', type: 'Lecture' },
            { time: '11:00-12:00', subject: 'Database Systems', faculty: 'Dr. Alice Green', room: 'LT-102', type: 'Tutorial' },
            { time: '2:00-3:00', subject: 'Mathematics Tutorial', faculty: 'Dr. Sarah Wilson', room: 'LT-104', type: 'Tutorial' }
          ] 
        },
        { 
          day: 'Wednesday', 
          slots: [
            { time: '9:00-10:00', subject: 'Database Systems Lab', faculty: 'Dr. Alice Green', room: 'Lab-302', type: 'Lab' },
            { time: '10:00-11:00', subject: 'Operating Systems', faculty: 'Dr. Mike Johnson', room: 'LT-103', type: 'Lecture' },
            { time: '11:00-12:00', subject: 'Data Structures', faculty: 'Dr. Robert Brown', room: 'LT-101', type: 'Lecture' },
            { time: '2:00-3:00', subject: 'Mathematics', faculty: 'Dr. Sarah Wilson', room: 'LT-104', type: 'Lecture' }
          ] 
        },
        { 
          day: 'Thursday', 
          slots: [
            { time: '9:00-10:00', subject: 'Data Structures', faculty: 'Dr. Robert Brown', room: 'LT-101', type: 'Lecture' },
            { time: '10:00-11:00', subject: 'Operating Systems Lab', faculty: 'Dr. Mike Johnson', room: 'Lab-301', type: 'Lab' },
            { time: '11:00-12:00', subject: 'Database Systems', faculty: 'Dr. Alice Green', room: 'LT-102', type: 'Lecture' },
            { time: '2:00-3:00', subject: 'Project Work', faculty: 'Dr. James Miller', room: 'Lab-303', type: 'Project' },
            { time: '3:00-4:00', subject: 'Professional Communication', faculty: 'Dr. Priya Sharma', room: 'LT-105', type: 'Lecture' }
          ] 
        },
        { 
          day: 'Friday', 
          slots: [
            { time: '9:00-10:00', subject: 'Mathematics', faculty: 'Dr. Sarah Wilson', room: 'LT-104', type: 'Lecture' },
            { time: '10:00-11:00', subject: 'Data Structures', faculty: 'Dr. Robert Brown', room: 'LT-101', type: 'Lecture' },
            { time: '11:00-12:00', subject: 'Operating Systems', faculty: 'Dr. Mike Johnson', room: 'LT-103', type: 'Tutorial' },
            { time: '2:00-3:00', subject: 'Database Systems Lab', faculty: 'Dr. Alice Green', room: 'Lab-302', type: 'Lab' },
            { time: '3:00-4:00', subject: 'Web Technologies', faculty: 'Dr. James Miller', room: 'Lab-304', type: 'Lab' }
          ] 
        }
      ]
    },
    fees: {
      structure: [
        { feeType: 'Tuition Fee', amount: '₹75,000', dueDate: '2024-12-31', status: 'Paid', paidDate: '2024-12-01' },
        { feeType: 'Hostel Fee', amount: '₹45,000', dueDate: '2024-12-31', status: 'Paid', paidDate: '2024-12-01' },
        { feeType: 'Library Fee', amount: '₹2,000', dueDate: '2024-12-31', status: 'Pending', paidDate: '-' },
        { feeType: 'Examination Fee', amount: '₹1,500', dueDate: '2024-12-31', status: 'Pending', paidDate: '-' },
        { feeType: 'Sports Fee', amount: '₹1,000', dueDate: '2024-12-31', status: 'Paid', paidDate: '2024-12-01' },
        { feeType: 'Development Fee', amount: '₹5,000', dueDate: '2024-12-31', status: 'Paid', paidDate: '2024-12-01' }
      ],
      totalPaid: '₹1,28,000',
      dueAmount: '₹3,500',
      nextDue: '2024-12-31',
      paymentHistory: [
        { semester: '1st', amount: '₹1,25,000', status: 'Paid', date: '2023-07-15' },
        { semester: '2nd', amount: '₹1,25,000', status: 'Paid', date: '2024-01-10' },
        { semester: '3rd', amount: '₹1,28,000', status: 'Partially Paid', date: '2024-07-12' }
      ]
    },
    hostel: {
      roomNo: 'B-204',
      block: 'B Block',
      warden: 'Dr. Smith',
      wardenContact: '+91 9876543211',
      messDue: '₹2,500',
      roomRent: '₹15,000/semester',
      amenities: ['AC', 'WiFi', 'Laundry', 'Gym', '24/7 Security', 'Medical Room'],
      roommates: [
        { name: 'Alice Johnson', id: '2023001003', phone: '+91 9876543212' },
        { name: 'Bob Williams', id: '2023001004', phone: '+91 9876543213' }
      ],
      rules: [
        'Check-in time: 10:00 PM',
        'Visitors allowed till 8:00 PM',
        'No smoking/alcohol in rooms',
        'Maintain cleanliness'
      ]
    },
    courses: {
      registered: [
        { code: 'CSE301', name: 'Data Structures', credits: 4, type: 'Core', faculty: 'Dr. Robert Brown', syllabus: 'Available' },
        { code: 'CSE302', name: 'Database Systems', credits: 3, type: 'Core', faculty: 'Dr. Alice Green', syllabus: 'Available' },
        { code: 'CSE303', name: 'Operating Systems', credits: 4, type: 'Core', faculty: 'Dr. Mike Johnson', syllabus: 'Available' },
        { code: 'MAT301', name: 'Discrete Mathematics', credits: 3, type: 'Core', faculty: 'Dr. Sarah Wilson', syllabus: 'Available' },
        { code: 'CSE351', name: 'Web Technologies', credits: 3, type: 'Elective', faculty: 'Dr. James Miller', syllabus: 'Available' },
        { code: 'HUM101', name: 'Professional Communication', credits: 2, type: 'Humanities', faculty: 'Dr. Priya Sharma', syllabus: 'Available' }
      ]
    },
    activities: {
      extracurricular: [
        { name: 'Coding Club', role: 'Member', meetings: 'Every Friday', status: 'Active' },
        { name: 'Robotics Team', role: 'Team Lead', meetings: 'Twice a week', status: 'Active' },
        { name: 'Sports - Basketball', role: 'Player', schedule: 'Mon, Wed, Fri - 5 PM', status: 'Active' },
        { name: 'Music Club', role: 'Member', meetings: 'Every Saturday', status: 'Inactive' }
      ],
      events: [
        { name: 'Tech Fest 2024', date: '2024-11-15', role: 'Participant', status: 'Completed' },
        { name: 'Hackathon', date: '2024-12-20', role: 'Organizer', status: 'Upcoming' },
        { name: 'Cultural Fest', date: '2025-02-10', role: 'Volunteer', status: 'Upcoming' }
      ],
      achievements: [
        { title: '1st Place in Coding Competition', date: '2024-10-20', organization: 'IEEE' },
        { title: 'Best Project Award', date: '2024-09-15', organization: 'Computer Science Dept.' },
        { title: 'Sports Championship Winner', date: '2024-08-10', organization: 'University Sports Board' }
      ]
    },
    feedback: {
      pending: [
        { course: 'Data Structures', faculty: 'Dr. Robert Brown', dueDate: '2024-12-30', type: 'Course Feedback' },
        { course: 'Database Systems', faculty: 'Dr. Alice Green', dueDate: '2024-12-30', type: 'Faculty Feedback' }
      ],
      submitted: [
        { course: 'Operating Systems', faculty: 'Dr. Mike Johnson', date: '2024-11-15', rating: '4.5/5' },
        { course: 'Mathematics', faculty: 'Dr. Sarah Wilson', date: '2024-11-10', rating: '4.0/5' }
      ]
    },
    examTimetable: {
      endSemester: [
        { 
          subject: 'Data Structures', 
          date: '2024-12-15', 
          time: '9:00 AM - 12:00 PM', 
          venue: 'Examination Hall A', 
          seatNo: 'A-25',
          floor: 'Ground Floor',
          invigilator: 'Dr. Robert Brown'
        },
        { 
          subject: 'Database Systems', 
          date: '2024-12-18', 
          time: '2:00 PM - 5:00 PM', 
          venue: 'Examination Hall B', 
          seatNo: 'B-12',
          floor: 'First Floor',
          invigilator: 'Dr. Alice Green'
        },
        { 
          subject: 'Operating Systems', 
          date: '2024-12-20', 
          time: '9:00 AM - 12:00 PM', 
          venue: 'Examination Hall C', 
          seatNo: 'C-08',
          floor: 'Second Floor',
          invigilator: 'Dr. Mike Johnson'
        },
        { 
          subject: 'Discrete Mathematics', 
          date: '2024-12-22', 
          time: '2:00 PM - 5:00 PM', 
          venue: 'Examination Hall A', 
          seatNo: 'A-30',
          floor: 'Ground Floor',
          invigilator: 'Dr. Sarah Wilson'
        }
      ],
      instructions: [
        'Carry your University ID Card',
        'Report 30 minutes before exam',
        'No electronic devices allowed',
        'Follow seating arrangement strictly'
      ]
    },
    library: {
      issuedBooks: [
        { 
          title: 'Introduction to Algorithms', 
          author: 'Thomas H. Cormen', 
          issueDate: '2024-11-15', 
          dueDate: '2024-12-15',
          fine: '₹0',
          status: 'Active'
        },
        { 
          title: 'Database System Concepts', 
          author: 'Abraham Silberschatz', 
          issueDate: '2024-11-20', 
          dueDate: '2024-12-20',
          fine: '₹0',
          status: 'Active'
        },
        { 
          title: 'Operating System Concepts', 
          author: 'Abraham Silberschatz', 
          issueDate: '2024-10-10', 
          dueDate: '2024-11-10',
          fine: '₹50',
          status: 'Returned'
        }
      ],
      history: [
        { title: 'Data Structures and Algorithms', period: 'Aug 2024 - Sep 2024', status: 'Returned' },
        { title: 'Computer Networks', period: 'Jul 2024 - Aug 2024', status: 'Returned' }
      ],
      fineDetails: {
        totalFine: '₹50',
        pending: '₹50',
        paid: '₹0'
      }
    },
    placement: {
      profile: {
        resumeStatus: 'Approved',
        resumeScore: '85%',
        placementEligibility: 'Eligible',
        trainingCompleted: 'Yes'
      },
      opportunities: [
        { company: 'Google', role: 'Software Engineer', deadline: '2025-01-15', status: 'Open' },
        { company: 'Microsoft', role: 'Backend Developer', deadline: '2025-01-20', status: 'Open' },
        { company: 'Amazon', role: 'SDE Intern', deadline: '2025-01-25', status: 'Open' }
      ],
      applied: [
        { company: 'Infosys', role: 'System Engineer', appliedDate: '2024-11-10', status: 'Under Review' },
        { company: 'TCS', role: 'Software Developer', appliedDate: '2024-11-15', status: 'Test Scheduled' }
      ],
      training: [
        { topic: 'Aptitude Training', date: '2024-12-05', status: 'Completed' },
        { topic: 'Technical Interview', date: '2024-12-20', status: 'Scheduled' },
        { topic: 'HR Interview Skills', date: '2025-01-05', status: 'Upcoming' }
      ]
    },
    notices: {
      important: [
        { title: 'End Semester Exam Schedule', date: '2024-12-01', priority: 'High' },
        { title: 'Fee Payment Deadline', date: '2024-12-25', priority: 'High' },
        { title: 'Hackathon Registration', date: '2024-12-10', priority: 'Medium' }
      ],
      events: [
        { title: 'Tech Fest 2024', date: '2024-12-15', venue: 'Main Auditorium' },
        { title: 'Career Guidance Workshop', date: '2024-12-20', venue: 'Seminar Hall' },
        { title: 'Cultural Festival', date: '2025-01-10', venue: 'University Ground' }
      ]
    }
  };

  // Merge context data with default data
  const studentData = contextStudentData ? {
    ...defaultStudentData,
    profile: {
      ...defaultStudentData.profile,
      ...contextStudentData.profile,
      id: studentId // Ensure student ID is always from props
    },
    // Calculate overall attendance from context data if available
    attendance: contextStudentData.attendance ? {
      ...defaultStudentData.attendance,
      overall: calculateOverallAttendance(contextStudentData.attendance),
      subjectWise: convertContextAttendance(contextStudentData.attendance)
    } : defaultStudentData.attendance,
    // Convert context marks to internals format
    internals: contextStudentData.marks ? {
      ...defaultStudentData.internals,
      marks: convertContextMarks(contextStudentData.marks)
    } : defaultStudentData.internals
  } : defaultStudentData;

  // Helper functions to convert context data
  function calculateOverallAttendance(attendanceData) {
    const overall = Object.values(attendanceData).reduce(
      (acc, curr) => {
        acc.attended += curr.attended;
        acc.total += curr.total;
        return acc;
      },
      { attended: 0, total: 0 }
    );
    return overall.total > 0 
      ? `${Math.round((overall.attended / overall.total) * 100)}%`
      : '0%';
  }

  function convertContextAttendance(attendanceData) {
    return Object.entries(attendanceData).map(([course, att]) => ({
      subject: course,
      attended: att.attended,
      total: att.total,
      percentage: att.percentage,
      trend: '→'
    }));
  }

  function convertContextMarks(marksData) {
    return Object.entries(marksData).map(([course, marks]) => ({
      subject: course,
      internal1: marks.internal1 || '-',
      internal2: marks.internal2 || '-',
      assignment: marks.assignment || '-',
      quiz: marks.quiz || '-',
      total: '-',
      average: '-'
    }));
  }

  const styles = {
    container: {
      minHeight: 'calc(100vh - 120px)',
      backgroundColor: '#f5f7fa',
      fontFamily: 'Arial, sans-serif'
    },
    dashboard: {
      padding: '20px'
    },
    header: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    },
    welcomeTitle: {
      fontSize: '28px',
      color: '#2d3748',
      marginBottom: '10px'
    },
    profileGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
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
      gap: '8px',
      marginBottom: '20px',
      flexWrap: 'wrap',
      backgroundColor: 'white',
      padding: '10px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    tab: {
      padding: '12px 20px',
      backgroundColor: 'white',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s',
      fontSize: '14px'
    },
    activeTab: {
      backgroundColor: '#2c5282',
      color: 'white',
      borderColor: '#2c5282'
    },
    content: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      minHeight: '400px'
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
      fontWeight: '600',
      borderBottom: '2px solid #e2e8f0',
      paddingBottom: '10px'
    },
    list: {
      listStyle: 'none',
      padding: 0
    },
    listItem: {
      padding: '12px 0',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    statusGood: {
      color: '#38a169',
      fontWeight: '600',
      backgroundColor: '#f0fff4',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    statusWarning: {
      color: '#d69e2e',
      fontWeight: '600',
      backgroundColor: '#fffbeb',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    statusPending: {
      color: '#e53e3e',
      fontWeight: '600',
      backgroundColor: '#fed7d7',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    statusInfo: {
      color: '#3182ce',
      fontWeight: '600',
      backgroundColor: '#ebf8ff',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '15px'
    },
    tableHeader: {
      backgroundColor: '#2c5282',
      color: 'white',
      padding: '12px',
      textAlign: 'left',
      fontWeight: '600'
    },
    tableCell: {
      padding: '12px',
      borderBottom: '1px solid #e2e8f0',
      textAlign: 'left'
    },
    progressBar: {
      width: '100%',
      height: '8px',
      backgroundColor: '#e2e8f0',
      borderRadius: '4px',
      overflow: 'hidden',
      marginTop: '5px'
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#38a169',
      borderRadius: '4px'
    },
    badge: {
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '600'
    }
  };

  // Render functions for each tab
  const renderOverview = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Academic Summary</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Current CGPA:</span>
            <span style={styles.statusGood}>{studentData.overview.cgpa}</span>
          </div>
          <div style={styles.listItem}>
            <span>Overall Attendance:</span>
            <span style={styles.statusGood}>{studentData.attendance.overall}</span>
          </div>
          <div style={styles.listItem}>
            <span>Class Rank:</span>
            <span style={styles.statusInfo}>{studentData.overview.rank}</span>
          </div>
          <div style={styles.listItem}>
            <span>Credits Completed:</span>
            <span>{studentData.overview.creditsCompleted}</span>
          </div>
          <div style={styles.listItem}>
            <span>Credits Remaining:</span>
            <span>{studentData.overview.creditsRemaining}</span>
          </div>
          <div style={styles.listItem}>
            <span>Current Backlogs:</span>
            <span style={studentData.overview.currentBacklogs === '0' ? styles.statusGood : styles.statusPending}>
              {studentData.overview.currentBacklogs}
            </span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Current Courses ({studentData.academics.currentCourses.length})</h3>
        <ul style={styles.list}>
          {studentData.academics.currentCourses.slice(0, 4).map((course, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{course.code}</strong><br />
                <small>{course.name}</small>
              </div>
              <span style={styles.statusGood}>{course.grade}</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Upcoming Exams</h3>
        <ul style={styles.list}>
          {studentData.academics.upcomingExams.slice(0, 3).map((exam, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{exam.subject}</strong><br />
                <small>{exam.date} | {exam.time}</small>
              </div>
              <span style={exam.importance === 'High' ? styles.statusPending : styles.statusWarning}>
                {exam.venue}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Recent Activities</h3>
        <ul style={styles.list}>
          {studentData.activities.achievements.slice(0, 2).map((achievement, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{achievement.title}</strong><br />
                <small>{achievement.date}</small>
              </div>
              <span style={styles.statusGood}>🏆</span>
            </li>
          ))}
          {studentData.activities.events.slice(0, 1).map((event, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{event.name}</strong><br />
                <small>{event.date}</small>
              </div>
              <span style={styles.statusInfo}>{event.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderAttendance = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Overall Attendance: {studentData.attendance.overall}</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Subject</th>
              <th style={styles.tableHeader}>Attended</th>
              <th style={styles.tableHeader}>Total</th>
              <th style={styles.tableHeader}>Percentage</th>
              <th style={styles.tableHeader}>Trend</th>
            </tr>
          </thead>
          <tbody>
            {studentData.attendance.subjectWise.map((subject, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{subject.subject}</td>
                <td style={styles.tableCell}>{subject.attended}</td>
                <td style={styles.tableCell}>{subject.total}</td>
                <td style={styles.tableCell}>
                  <span style={parseInt(subject.percentage) > 75 ? styles.statusGood : styles.statusWarning}>
                    {subject.percentage}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <span style={subject.trend === '↑' ? styles.statusGood : styles.statusWarning}>
                    {subject.trend}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Monthly Attendance Trend</h3>
        <div style={styles.list}>
          {studentData.attendance.monthlyTrend.map((month, index) => (
            <div key={index} style={styles.listItem}>
              <span>{month.month}:</span>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <div style={styles.progressBar}>
                  <div style={{...styles.progressFill, width: month.percentage}}></div>
                </div>
                <span style={styles.statusInfo}>{month.percentage}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderInternals = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Internal Assessment Marks</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Subject</th>
              <th style={styles.tableHeader}>Internal 1</th>
              <th style={styles.tableHeader}>Internal 2</th>
              <th style={styles.tableHeader}>Assignment</th>
              <th style={styles.tableHeader}>Quiz</th>
              <th style={styles.tableHeader}>Total</th>
              <th style={styles.tableHeader}>Average</th>
            </tr>
          </thead>
          <tbody>
            {studentData.internals.marks.map((subject, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{subject.subject}</td>
                <td style={styles.tableCell}>{subject.internal1}</td>
                <td style={styles.tableCell}>{subject.internal2}</td>
                <td style={styles.tableCell}>{subject.assignment}</td>
                <td style={styles.tableCell}>{subject.quiz}</td>
                <td style={styles.tableCell}>
                  <span style={styles.statusGood}>{subject.total}</span>
                </td>
                <td style={styles.tableCell}>
                  <span style={parseFloat(subject.average) > 80 ? styles.statusGood : styles.statusWarning}>
                    {subject.average}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Upcoming Assessments</h3>
        <ul style={styles.list}>
          {studentData.internals.upcomingAssessments.map((assessment, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{assessment.subject}</strong><br />
                <small>{assessment.type} - Due: {assessment.dueDate}</small>
              </div>
              <span style={styles.statusWarning}>{assessment.weightage}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderResults = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Semester-wise Results</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Semester</th>
              <th style={styles.tableHeader}>SGPA</th>
              <th style={styles.tableHeader}>CGPA</th>
              <th style={styles.tableHeader}>Backlogs</th>
              <th style={styles.tableHeader}>Rank</th>
            </tr>
          </thead>
          <tbody>
            {studentData.results.semesterResults.map((result, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{result.semester}</td>
                <td style={styles.tableCell}>{result.sgpa}</td>
                <td style={styles.tableCell}>{result.cgpa}</td>
                <td style={styles.tableCell}>
                  <span style={result.backlogs === '0' ? styles.statusGood : styles.statusPending}>
                    {result.backlogs}
                  </span>
                </td>
                <td style={styles.tableCell}>{result.rank}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>End Semester Results</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Subject</th>
              <th style={styles.tableHeader}>Credits</th>
              <th style={styles.tableHeader}>Grade</th>
              <th style={styles.tableHeader}>Grade Points</th>
              <th style={styles.tableHeader}>Marks</th>
            </tr>
          </thead>
          <tbody>
            {studentData.results.endSemResults.map((result, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{result.subject}</td>
                <td style={styles.tableCell}>{result.credits}</td>
                <td style={styles.tableCell}>
                  <span style={styles.statusGood}>{result.grade}</span>
                </td>
                <td style={styles.tableCell}>{result.gradePoints}</td>
                <td style={styles.tableCell}>{result.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTimetable = () => (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>Weekly Class Schedule</h3>
      <div style={styles.grid}>
        {studentData.timetable.schedule.map((day, index) => (
          <div key={index} style={{...styles.card, backgroundColor: '#f0f9ff'}}>
            <h4 style={{color: '#2c5282', marginBottom: '15px'}}>{day.day}</h4>
            <ul style={styles.list}>
              {day.slots.map((slot, slotIndex) => (
                <li key={slotIndex} style={{...styles.listItem, borderBottom: '1px solid #e2e8f0', padding: '8px 0'}}>
                  <div style={{flex: 1}}>
                    <div style={{fontWeight: '600'}}>{slot.time}</div>
                    <div style={{fontSize: '14px', color: '#4a5568'}}>
                      {slot.subject} - {slot.faculty}
                    </div>
                    <div style={{fontSize: '12px', color: '#718096'}}>
                      {slot.room} | {slot.type}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFees = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Fee Structure</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Fee Type</th>
              <th style={styles.tableHeader}>Amount</th>
              <th style={styles.tableHeader}>Due Date</th>
              <th style={styles.tableHeader}>Paid Date</th>
              <th style={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {studentData.fees.structure.map((fee, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{fee.feeType}</td>
                <td style={styles.tableCell}>{fee.amount}</td>
                <td style={styles.tableCell}>{fee.dueDate}</td>
                <td style={styles.tableCell}>{fee.paidDate}</td>
                <td style={styles.tableCell}>
                  <span style={fee.status === 'Paid' ? styles.statusGood : styles.statusPending}>
                    {fee.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Payment Summary</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Total Paid:</span>
            <span style={styles.statusGood}>{studentData.fees.totalPaid}</span>
          </div>
          <div style={styles.listItem}>
            <span>Due Amount:</span>
            <span style={styles.statusPending}>{studentData.fees.dueAmount}</span>
          </div>
          <div style={styles.listItem}>
            <span>Next Due Date:</span>
            <span style={styles.statusWarning}>{studentData.fees.nextDue}</span>
          </div>
        </div>

        <h4 style={{marginTop: '20px', marginBottom: '15px'}}>Payment History</h4>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Semester</th>
              <th style={styles.tableHeader}>Amount</th>
              <th style={styles.tableHeader}>Date</th>
              <th style={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {studentData.fees.paymentHistory.map((payment, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{payment.semester}</td>
                <td style={styles.tableCell}>{payment.amount}</td>
                <td style={styles.tableCell}>{payment.date}</td>
                <td style={styles.tableCell}>
                  <span style={payment.status === 'Paid' ? styles.statusGood : styles.statusWarning}>
                    {payment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
        <h3 style={styles.cardTitle}>Roommates</h3>
        <ul style={styles.list}>
          {studentData.hostel.roommates.map((roommate, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{roommate.name}</strong><br />
                <small>ID: {roommate.id}</small>
              </div>
              <span style={styles.statusInfo}>{roommate.phone}</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Fee & Amenities</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Room Rent:</span>
            <span>{studentData.hostel.roomRent}</span>
          </div>
          <div style={styles.listItem}>
            <span>Mess Due:</span>
            <span style={styles.statusPending}>{studentData.hostel.messDue}</span>
          </div>
          <div style={styles.listItem}>
            <span>Amenities:</span>
            <span>
              {studentData.hostel.amenities.map((amenity, index) => (
                <span key={index} style={{...styles.statusGood, marginRight: '5px'}}>
                  {amenity}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>Registered Courses ({studentData.courses.registered.length})</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.tableHeader}>Course Code</th>
            <th style={styles.tableHeader}>Course Name</th>
            <th style={styles.tableHeader}>Credits</th>
            <th style={styles.tableHeader}>Type</th>
            <th style={styles.tableHeader}>Faculty</th>
            <th style={styles.tableHeader}>Syllabus</th>
          </tr>
        </thead>
        <tbody>
          {studentData.courses.registered.map((course, index) => (
            <tr key={index}>
              <td style={styles.tableCell}>{course.code}</td>
              <td style={styles.tableCell}>{course.name}</td>
              <td style={styles.tableCell}>{course.credits}</td>
              <td style={styles.tableCell}>
                <span style={course.type === 'Core' ? styles.statusGood : styles.statusInfo}>
                  {course.type}
                </span>
              </td>
              <td style={styles.tableCell}>{course.faculty}</td>
              <td style={styles.tableCell}>
                <span style={styles.statusInfo}>{course.syllabus}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderActivities = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Extracurricular Activities</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Activity</th>
              <th style={styles.tableHeader}>Role</th>
              <th style={styles.tableHeader}>Schedule</th>
              <th style={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {studentData.activities.extracurricular.map((activity, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{activity.name}</td>
                <td style={styles.tableCell}>{activity.role}</td>
                <td style={styles.tableCell}>{activity.meetings}</td>
                <td style={styles.tableCell}>
                  <span style={activity.status === 'Active' ? styles.statusGood : styles.statusWarning}>
                    {activity.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Events & Competitions</h3>
        <ul style={styles.list}>
          {studentData.activities.events.map((event, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{event.name}</strong><br />
                <small>Date: {event.date} | Role: {event.role}</small>
              </div>
              <span style={event.status === 'Completed' ? styles.statusGood : styles.statusInfo}>
                {event.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Achievements</h3>
        <ul style={styles.list}>
          {studentData.activities.achievements.map((achievement, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{achievement.title}</strong><br />
                <small>{achievement.date} | {achievement.organization}</small>
              </div>
              <span style={styles.statusGood}>🏆</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderFeedback = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Pending Feedback</h3>
        <ul style={styles.list}>
          {studentData.feedback.pending.map((feedback, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{feedback.course}</strong><br />
                <small>Faculty: {feedback.faculty} | Due: {feedback.dueDate}</small>
              </div>
              <span style={styles.statusPending}>Pending</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Submitted Feedback</h3>
        <ul style={styles.list}>
          {studentData.feedback.submitted.map((feedback, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{feedback.course}</strong><br />
                <small>Faculty: {feedback.faculty} | Date: {feedback.date}</small>
              </div>
              <span style={styles.statusGood}>{feedback.rating}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderExamTimetable = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>End Semester Exam Schedule</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Subject</th>
              <th style={styles.tableHeader}>Date</th>
              <th style={styles.tableHeader}>Time</th>
              <th style={styles.tableHeader}>Venue</th>
              <th style={styles.tableHeader}>Seat No</th>
              <th style={styles.tableHeader}>Floor</th>
            </tr>
          </thead>
          <tbody>
            {studentData.examTimetable.endSemester.map((exam, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{exam.subject}</td>
                <td style={styles.tableCell}>{exam.date}</td>
                <td style={styles.tableCell}>{exam.time}</td>
                <td style={styles.tableCell}>{exam.venue}</td>
                <td style={styles.tableCell}>
                  <span style={styles.statusInfo}>{exam.seatNo}</span>
                </td>
                <td style={styles.tableCell}>{exam.floor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Exam Instructions</h3>
        <ul style={styles.list}>
          {studentData.examTimetable.instructions.map((instruction, index) => (
            <li key={index} style={{...styles.listItem, borderBottom: '1px solid #e2e8f0', padding: '10px 0'}}>
              <span style={{color: '#4a5568'}}>• {instruction}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderLibrary = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Currently Issued Books</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>Book Title</th>
              <th style={styles.tableHeader}>Author</th>
              <th style={styles.tableHeader}>Issue Date</th>
              <th style={styles.tableHeader}>Due Date</th>
              <th style={styles.tableHeader}>Fine</th>
              <th style={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {studentData.library.issuedBooks.map((book, index) => (
              <tr key={index}>
                <td style={styles.tableCell}>{book.title}</td>
                <td style={styles.tableCell}>{book.author}</td>
                <td style={styles.tableCell}>{book.issueDate}</td>
                <td style={styles.tableCell}>{book.dueDate}</td>
                <td style={styles.tableCell}>
                  <span style={book.fine === '₹0' ? styles.statusGood : styles.statusPending}>
                    {book.fine}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  <span style={book.status === 'Active' ? styles.statusGood : styles.statusInfo}>
                    {book.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Library Fine Details</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Total Fine:</span>
            <span style={styles.statusPending}>{studentData.library.fineDetails.totalFine}</span>
          </div>
          <div style={styles.listItem}>
            <span>Pending:</span>
            <span style={styles.statusPending}>{studentData.library.fineDetails.pending}</span>
          </div>
          <div style={styles.listItem}>
            <span>Paid:</span>
            <span style={styles.statusGood}>{studentData.library.fineDetails.paid}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlacement = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Placement Profile</h3>
        <div style={styles.list}>
          <div style={styles.listItem}>
            <span>Resume Status:</span>
            <span style={styles.statusGood}>{studentData.placement.profile.resumeStatus}</span>
          </div>
          <div style={styles.listItem}>
            <span>Resume Score:</span>
            <span style={styles.statusGood}>{studentData.placement.profile.resumeScore}</span>
          </div>
          <div style={styles.listItem}>
            <span>Placement Eligibility:</span>
            <span style={styles.statusGood}>{studentData.placement.profile.placementEligibility}</span>
          </div>
          <div style={styles.listItem}>
            <span>Training Completed:</span>
            <span style={styles.statusGood}>{studentData.placement.profile.trainingCompleted}</span>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Job Opportunities</h3>
        <ul style={styles.list}>
          {studentData.placement.opportunities.map((job, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{job.company}</strong><br />
                <small>{job.role} | Deadline: {job.deadline}</small>
              </div>
              <span style={styles.statusInfo}>{job.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Training Sessions</h3>
        <ul style={styles.list}>
          {studentData.placement.training.map((session, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{session.topic}</strong><br />
                <small>Date: {session.date}</small>
              </div>
              <span style={session.status === 'Completed' ? styles.statusGood : styles.statusInfo}>
                {session.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderNotices = () => (
    <div style={styles.grid}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Important Notices</h3>
        <ul style={styles.list}>
          {studentData.notices.important.map((notice, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{notice.title}</strong><br />
                <small>Date: {notice.date}</small>
              </div>
              <span style={notice.priority === 'High' ? styles.statusPending : styles.statusWarning}>
                {notice.priority}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Upcoming Events</h3>
        <ul style={styles.list}>
          {studentData.notices.events.map((event, index) => (
            <li key={index} style={styles.listItem}>
              <div>
                <strong>{event.title}</strong><br />
                <small>Date: {event.date} | Venue: {event.venue}</small>
              </div>
              <span style={styles.statusInfo}>Event</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderMarks = () => (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>Marks Summary</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.tableHeader}>Course</th>
            <th style={styles.tableHeader}>Internal 1</th>
            <th style={styles.tableHeader}>Internal 2</th>
            <th style={styles.tableHeader}>Assignment</th>
            <th style={styles.tableHeader}>Quiz</th>
          </tr>
        </thead>
        <tbody>
          {studentData.internals.marks.map((course, index) => (
            <tr key={index}>
              <td style={styles.tableCell}>{course.subject}</td>
              <td style={styles.tableCell}>{course.internal1}</td>
              <td style={styles.tableCell}>{course.internal2}</td>
              <td style={styles.tableCell}>{course.assignment}</td>
              <td style={styles.tableCell}>{course.quiz}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return renderOverview();
      case 'attendance': return renderAttendance();
      case 'internals': return renderInternals();
      case 'marks': return renderMarks();
      case 'results': return renderResults();
      case 'timetable': return renderTimetable();
      case 'fees': return renderFees();
      case 'hostel': return renderHostel();
      case 'courses': return renderCourses();
      case 'activities': return renderActivities();
      case 'feedback': return renderFeedback();
      case 'examTimetable': return renderExamTimetable();
      case 'library': return renderLibrary();
      case 'placement': return renderPlacement();
      case 'notices': return renderNotices();
      default: return renderOverview();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.dashboard}>
        {/* Header Section */}
        <div style={styles.header}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
            <div>
              <h2 style={styles.welcomeTitle}>
                Welcome back, {studentData.profile.name}!
              </h2>
              <p style={{color: '#718096', marginBottom: '15px'}}>
                Student ID: {studentData.profile.id} | {studentData.profile.branch} | {studentData.profile.semester}
              </p>
            </div>
            <button 
              style={{
                backgroundColor: '#e53e3e',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
              onClick={onLogout}
            >
              Logout
            </button>
          </div>
          
          <div style={styles.profileGrid}>
            <div style={styles.profileItem}>
              <strong>Section</strong><br />{studentData.profile.section}
            </div>
            <div style={styles.profileItem}>
              <strong>Batch</strong><br />{studentData.profile.batch}
            </div>
            <div style={styles.profileItem}>
              <strong>Email</strong><br />{studentData.profile.email}
            </div>
            <div style={styles.profileItem}>
              <strong>Phone</strong><br />{studentData.profile.phone}
            </div>
            <div style={styles.profileItem}>
              <strong>Blood Group</strong><br />{studentData.profile.bloodGroup}
            </div>
            <div style={styles.profileItem}>
              <strong>Emergency Contact</strong><br />{studentData.profile.emergencyContact}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={styles.tabs}>
          {[
            { id: 'overview', label: '📊 Overview' },
            { id: 'attendance', label: '📅 Attendance' },
            { id: 'internals', label: '📝 Internals' },
            { id: 'marks', label: '🔢 Marks' },
            { id: 'results', label: '🎯 Results' },
            { id: 'timetable', label: '🕒 Timetable' },
            { id: 'fees', label: '💰 Fees' },
            { id: 'hostel', label: '🏠 Hostel' },
            { id: 'courses', label: '📚 Courses' },
            { id: 'activities', label: '⚡ Activities' },
            { id: 'feedback', label: '💬 Feedback' },
            { id: 'examTimetable', label: '📋 Exams' },
            { id: 'library', label: '📖 Library' },
            { id: 'placement', label: '💼 Placement' },
            { id: 'notices', label: '📢 Notices' }
          ].map(tab => (
            <button
              key={tab.id}
              style={{
                ...styles.tab,
                ...(activeTab === tab.id ? styles.activeTab : {})
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={styles.content}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;