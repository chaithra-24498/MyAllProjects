class stud {
  student_name: string = "sri";
}

class teacher extends stud {
  teacher_name: string = "priya";
}

let t = new teacher();

console.log(t.student_name); 
console.log(t.teacher_name); 
