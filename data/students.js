const studentData = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', attendance: 65, subjects: [{ name: 'A', marks: 50 }, { name: 'B', marks: 60 }, { name: 'C', marks: 70 }, { name: 'D', marks: 45 }] },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', attendance: 72, subjects: [{ name: 'A', marks: 80 }, { name: 'B', marks: 65 }, { name: 'C', marks: 68 }, { name: 'D', marks: 72 }] },
    { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', attendance: 95, subjects: [{ name: 'A', marks: 90 }, { name: 'B', marks: 85 }, { name: 'C', marks: 92 }, { name: 'D', marks: 88 }] },
    { id: 4, name: 'Mary Williams', email: 'mary.williams@example.com', attendance: 91, subjects: [{ name: 'A', marks: 95 }, { name: 'B', marks: 92 }, { name: 'C', marks: 88 }, { name: 'D', marks: 90 }] },
    { id: 5, name: 'Charlie Brown', email: 'charlie.brown@example.com', attendance: 82, subjects: [{ name: 'A', marks: 70 }, { name: 'B', marks: 75 }, { name: 'C', marks: 68 }, { name: 'D', marks: 80 }] },
    { id: 6, name: 'Lucy van Pelt', email: 'lucy.vanpelt@example.com', attendance: 88, subjects: [{ name: 'A', marks: 85 }, { name: 'B', marks: 80 }, { name: 'C', marks: 78 }, { name: 'D', marks: 72 }] },
  ];
  
  export const students = studentData.map(student => {
    const totalMarks = student.subjects.reduce((sum, subject) => sum + subject.marks, 0);
    const averageMark = totalMarks / student.subjects.length;
    const lowestMarkSubject = student.subjects.reduce((lowest, subject) => subject.marks < lowest.marks ? subject : lowest);
  
    const risk = averageMark < 75 ? 'High' : 'Low';
    let improvement = '';

    if (risk === 'High') {
        improvement = 'Requires immediate academic intervention.';
    } else {
        improvement = `Focus on improving your grade in ${lowestMarkSubject.name}.`;
    }
  
    return {
      ...student,
      averageMark: averageMark.toFixed(2),
      risk,
      improvement,
    };
  });
  