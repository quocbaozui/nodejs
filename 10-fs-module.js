const { readFileSync, writeFileSync } = require("fs");

console.log("start");
const first = readFileSync("content/first.txt", "utf8");
const second = readFileSync("content/second.txt", "utf8");

writeFileSync(
  "content/result-async.txt",
  `Here is the result : ${first}, ${second}`,
  { flag: "w" }
); // "a" là append thêm vào file
// "w" là overwrite vào file

console.log("done with this task");
console.log("starting the next one");
