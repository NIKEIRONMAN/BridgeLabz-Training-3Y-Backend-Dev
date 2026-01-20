//Read file
const { log } = require("console");
const fs = require("fs");
const readStream = fs.createReadStream("./practice/input.txt", { encoding: "utf8",
    highWaterMark: 64*1024 //64KB
 });

readStream.on("data", (chunk) => {
  console.log("chunk received:", chunk.length);
  log(chunk);
});
readStream.on("end", () => {
  console.log("File reading completed.");
});

// write stream
const writeStream = fs.createWriteStream("./output.txt", { encoding: "utf8" });
writeStream.write("Hello, this is a test.\n");
writeStream.write("Writing data to the file using streams.\n");
writeStream.end("This is the end of the file.\n");
writeStream.on("finish", () => {
    console.log("File writing completed.");
});

//Transform stream
const { Transform } = require("stream");    
const upperCaseTransform = new Transform({
    transform(chunk, encoding, callback) {  
        this.push(chunk.toString().toUpperCase());
        callback();
    }
});
const input
    = fs.createReadStream("./practice/input.txt", { encoding: "utf8" });
const output = fs.createWriteStream("./practice/output_uppercase.txt", { encoding: "utf8" });
input.pipe(upperCaseTransform).pipe(output);
output.on("finish", () => {
    console.log("Transformed file writing completed.");
});