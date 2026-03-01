type PointType = {
  x: number;
  y: number;
};

interface PointInterface {
  x: number;
  y: number;
}
function printPoint(point: PointType | PointInterface): void {
  console.log(`x: ${point.x}, y: ${point.y}`);
}

printPoint({ x: 10, y: 20 });
printPoint({ x: 5, y: 15 });