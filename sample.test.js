import { max } from "./sample.js";

if (max(3, 1) !== 3) {
  console.error("max(3, 1) failed", max(3, 1));
  process.exit(1);
}
if (max(1, 3) !== 3) {
  console.error("max(1, 3) failed", max(1, 3));
  process.exit(1);
}
if (max(2, 2) !== 2) {
  console.error("max(2, 2) failed", max(2, 2));
  process.exit(1);
}
console.log("max tests passed");
