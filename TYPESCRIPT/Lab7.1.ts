function printName(obj: { first: string; last?: string }) {
  console.log(obj.first + (obj.last ? " " + obj.last : ""));
}
printName({ first: "chaithra" });                 
printName({ first: "chaithra", last: "srinivasapuram" });