/*************************************************
 * ARRAYS & OBJECTS ASSIGNMENT
 * FILE: arrays-objects-assignment.js
 * PURPOSE: PRACTICE ARRAYS, OBJECTS & ARRAY METHODS
 *************************************************/


/* =================================================
   QUESTION 1: CREATE STUDENT OBJECTS
   - CREATE AN ARRAY CALLED "students"
   - EACH STUDENT MUST HAVE id, name, age, grades
   ================================================= */

// ARRAY OF STUDENT OBJECTS
const students = [
  {
    id: 1,
    name: "Alice Johnson",
    age: 20,
    grades: [85, 92, 78]
  },
  {
    id: 2,
    name: "Brian Smith",
    age: 22,
    grades: [60, 58, 65]
  },
  {
    id: 3,
    name: "Cynthia Brown",
    age: 19,
    grades: [95, 88, 91]
  },
  {
    id: 4,
    name: "Daniel Wilson",
    age: 21,
    grades: [45, 55, 50]
  },
  {
    id: 5,
    name: "Eva Green",
    age: 23,
    grades: [70, 75, 80]
  }
];

// TEST OUTPUT FOR QUESTION 1
console.log("STUDENTS ARRAY:", students);


/* =================================================
   QUESTION 2: CALCULATE AVERAGES
   - FUNCTION CALCULATES AVERAGE OF GRADES
   - ROUNDS RESULT TO 2 DECIMAL PLACES
   - USE map() TO ADD 'average' PROPERTY
   ================================================= */

// FUNCTION TO CALCULATE AVERAGE GRADE
function calculateAverage(grades) {
  const sum = grades.reduce((total, grade) => total + grade, 0);
  const average = sum / grades.length;
  return Number(average.toFixed(2));
}

// CREATE NEW ARRAY WITH AVERAGE ADDED (NO MUTATION)
const studentsWithAverage = students.map(student => {
  return {
    ...student, // COPY ORIGINAL STUDENT OBJECT
    average: calculateAverage(student.grades)
  };
});

// TEST OUTPUT FOR QUESTION 2
console.log("STUDENTS WITH AVERAGE:", studentsWithAverage);


/* =================================================
   QUESTION 3: FILTER PASSING STUDENTS
   - RETURN ONLY STUDENTS WITH AVERAGE >= 60
   - USE filter() METHOD
   ================================================= */

// FUNCTION TO GET PASSING STUDENTS
function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

// TEST OUTPUT FOR QUESTION 3
const passingStudents = getPassingStudents(studentsWithAverage);
console.log("PASSING STUDENTS:", passingStudents);


/* =================================================
   QUESTION 4: CALCULATE CLASS AVERAGE
   - CALCULATE AVERAGE OF ALL STUDENT AVERAGES
   - USE reduce() METHOD
   - ROUND RESULT TO 2 DECIMAL PLACES
   ================================================= */

// FUNCTION TO CALCULATE CLASS AVERAGE
function calculateClassAverage(students) {
  const totalAverage = students.reduce((total, student) => {
    return total + student.average;
  }, 0); // INITIAL VALUE PROVIDED

  const classAverage = totalAverage / students.length;
  return Number(classAverage.toFixed(2));
}

// TEST OUTPUT FOR QUESTION 4
const classAvg = calculateClassAverage(studentsWithAverage);
console.log("CLASS AVERAGE:", classAvg);


/* =================================================
   QUESTION 5: FIND STUDENT BY ID
   - RETURN STUDENT OBJECT MATCHING ID
   - USE find() METHOD
   - RETURN null IF STUDENT NOT FOUND
   ================================================= */

// FUNCTION TO FIND STUDENT BY ID
function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student || null;
}

// TEST OUTPUT FOR QUESTION 5
console.log("STUDENT WITH ID 3:", findStudentById(studentsWithAverage, 3));
console.log("STUDENT WITH ID 10:", findStudentById(studentsWithAverage, 10));
