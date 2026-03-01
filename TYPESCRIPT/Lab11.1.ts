interface Student {
  id?: number; 
  name: string;
  marks: number;
}

const students: Student[] = [
  { name: "Chaithra", marks: 85 },
  { name: "Anu", marks: 90 },
  { name: "Priya", marks: 78 }
];

students.forEach((student: Student) => {
  console.log(student.name, student.marks);
});
