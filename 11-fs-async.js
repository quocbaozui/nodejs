// đây là cách sử dụng sync thay cho code chạy ở dưới

// const { readFile, writeFile } = require("fs/promises");
// async function processFile() {
//   const first = await readFile("./content/first.txt", "utf8");
//   const second = await readFile("./content/second.txt", "utf8");

//   writeFile("./content/result-async.txt", "Haha");
// }

// processFile();

const { readFile, writeFile } = require("fs");

console.log("start");
readFile("./content/first.txt", "utf8", (err, result) => {
  if (err) {
    console.log(err);
    return;
  }

  const first = result;
  readFile("./content/second.txt", "utf8", (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    const second = result;
    writeFile(
      "./content/result-async.txt",
      `Here is the result: ${(first, second)}`,
      (err, result) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log("Ghi tập tin thành công!");
      }
    );
  });
});

console.log("Starting with next step");
