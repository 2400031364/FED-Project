import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

// Sample initial data
const initialData = {
  students: {
    '2023001001': {
      profile: {
        name: 'John Doe',
        id: '2023001001',
        branch: 'Computer Science Engineering',
        semester: '3rd Semester',
        email: 'john.doe@kluniversity.in',
        phone: '+91 9876543210',
        section: 'CSE-A'
      },
      attendance: {
        'CSE301': { attended: 45, total: 48, percentage: '94%' },
        'CSE302': { attended: 42, total: 48, percentage: '88%' },
        'CSE303': { attended: 44, total: 48, percentage: '92%' }
      },
      marks: {
        'CSE301': { internal1: '28/30', internal2: '26/30', assignment: '9/10' },
        'CSE302': { internal1: '25/30', internal2: '27/30', assignment: '8/10' }
      }
    },
    '2023001002': {
      profile: {
        name: 'Jane Smith',
        id: '2023001002',
        branch: 'Computer Science Engineering',
        semester: '3rd Semester',
        email: 'jane.smith@kluniversity.in',
        phone: '+91 9876543211',
        section: 'CSE-A'
      },
      attendance: {
        'CSE301': { attended: 43, total: 48, percentage: '90%' },
        'CSE302': { attended: 40, total: 48, percentage: '83%' },
        'CSE303': { attended: 46, total: 48, percentage: '96%' }
      },
      marks: {
        'CSE301': { internal1: '26/30', internal2: '24/30', assignment: '8/10' },
        'CSE302': { internal1: '28/30', internal2: '25/30', assignment: '9/10' }
      }
    }
  },
  faculty: {
    '10001': {
      profile: {
        name: 'Dr. Robert Brown',
        id: '10001',
        department: 'Computer Science Engineering'
      },
      courses: ['CSE301', 'CSE302']
    }
  },
  courses: {
    'CSE301': {
      name: 'Data Structures',
      faculty: '10001',
      sections: ['CSE-A', 'CSE-B']
    },
    'CSE302': {
      name: 'Database Systems',
      faculty: '10001',
      sections: ['CSE-A', 'CSE-B']
    }
  }
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('university-erp-data');
    return saved ? JSON.parse(saved) : initialData;
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('university-erp-data', JSON.stringify(data));
  }, [data]);

  // Update student attendance
  const updateStudentAttendance = (studentId, courseCode, attended, total) => {
    setData(prev => ({
      ...prev,
      students: {
        ...prev.students,
        [studentId]: {
          ...prev.students[studentId],
          attendance: {
            ...prev.students[studentId].attendance,
            [courseCode]: {
              attended,
              total,
              percentage: `${Math.round((attended / total) * 100)}%`
            }
          }
        }
      }
    }));
  };

  // Update multiple students' attendance for a course
  const updateBatchAttendance = (courseCode, section, date, attendanceRecords) => {
    setData(prev => {
      const updatedStudents = { ...prev.students };
      
      Object.entries(attendanceRecords).forEach(([studentId, isPresent]) => {
        if (updatedStudents[studentId]) {
          const current = updatedStudents[studentId].attendance[courseCode] || { attended: 0, total: 0 };
          updatedStudents[studentId] = {
            ...updatedStudents[studentId],
            attendance: {
              ...updatedStudents[studentId].attendance,
              [courseCode]: {
                attended: current.attended + (isPresent ? 1 : 0),
                total: current.total + 1,
                percentage: `${Math.round(((current.attended + (isPresent ? 1 : 0)) / (current.total + 1)) * 100)}%`
              }
            }
          };
        }
      });

      return {
        ...prev,
        students: updatedStudents
      };
    });
  };

  // Update student marks
  const updateStudentMarks = (studentId, courseCode, marks) => {
    setData(prev => ({
      ...prev,
      students: {
        ...prev.students,
        [studentId]: {
          ...prev.students[studentId],
          marks: {
            ...prev.students[studentId].marks,
            [courseCode]: marks
          }
        }
      }
    }));
  };

  // Update multiple students' marks for a course
  const updateBatchMarks = (courseCode, section, examType, marksRecords) => {
    setData(prev => {
      const updatedStudents = { ...prev.students };
      
      Object.entries(marksRecords).forEach(([studentId, marks]) => {
        if (updatedStudents[studentId]) {
          updatedStudents[studentId] = {
            ...updatedStudents[studentId],
            marks: {
              ...updatedStudents[studentId].marks,
              [courseCode]: {
                ...updatedStudents[studentId].marks[courseCode],
                [examType]: marks
              }
            }
          };
        }
      });

      return {
        ...prev,
        students: updatedStudents
      };
    });
  };

  // Get students by section and course
  const getStudentsBySectionAndCourse = (section, courseCode) => {
    return Object.values(data.students).filter(student => 
      student.profile.section === section && 
      student.attendance[courseCode]
    );
  };

  // Get faculty courses
  const getFacultyCourses = (facultyId) => {
    return Object.entries(data.courses)
      .filter(([_, course]) => course.faculty === facultyId)
      .map(([code, course]) => ({ code, ...course }));
  };

  const value = {
    data,
    updateStudentAttendance,
    updateBatchAttendance,
    updateStudentMarks,
    updateBatchMarks,
    getStudentsBySectionAndCourse,
    getFacultyCourses
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};