const path =  require("path")

console.log(path.sep); // -> \

// Kế hợp các đường dẫn đã cho thành 1 đường dẫn chuẩn hóa
const filePath = path.join("/content/", "subfolder", "text.txt")
console.log(filePath); // -> \content\subfolder\text.txt

// trả về phần cuối cùng của đường dẫn 
const base = path.basename(filePath)
console.log(base); // -> text.text

// giải quyết một chuỗi đường dẫn hoặc các đoạn đường dẫn thành một đường dẫn tuyệt đối (absolute path)
const absolute = path.resolve(__dirname, "content", "subfolder", "text.txt")
console.log(absolute); // -> D:\Workplace\Hoc_NodeJs\content\subfolder\text.txt