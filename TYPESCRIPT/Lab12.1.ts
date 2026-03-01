const Direction = {
  Up: 0,
  Down: 1,
  Left: 2,
  Right: 3
} as const;

const myDirection = Direction.Left;
console.log(myDirection); 

const Status = {
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED"
} as const;

const myStatus = Status.SUCCESS;
console.log(myStatus);