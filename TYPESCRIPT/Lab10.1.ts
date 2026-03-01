interface User {
  readonly id: number;
  name: string;
  age?: number;
}

const user: User = {
  id: 1,
  name: "Radha",
  age: 22
};

console.log(user.id);
console.log(user.name);
console.log(user.age);

