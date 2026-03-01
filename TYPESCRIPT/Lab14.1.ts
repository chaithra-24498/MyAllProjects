class Student {
  readonly id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}

const student = new Student(1, "Chaithra");
console.log(student.id);
console.log(student.name);
