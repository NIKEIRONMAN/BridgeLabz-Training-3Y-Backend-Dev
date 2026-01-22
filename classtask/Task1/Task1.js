const fs = require("fs");

const command = process.argv[2];
const filePath = process.argv[3];
const data = process.argv[4];

function handleError(err) {
  if (err.code === "ENOENT") {
    console.error("Error: File or directory not found");
  } else if (err.code === "EACCES") {
    console.error("Error: Permission denied");
  } else {
    console.error("Error:", err.message);
  }
}

switch (command) {
  case "read":
    fs.readFile(filePath, "utf8", (err, content) => {
      if (err) return handleError(err);
      console.log(content);
    });
    break;

  case "write":
    fs.writeFile(filePath, data, (err) => {
      if (err) return handleError(err);
      console.log("File written successfully");
    });
    break;

  case "append":
    fs.appendFile(filePath, data + "\n", (err) => {
      if (err) return handleError(err);
      console.log("Log appended successfully");
    });
    break;

  case "copy":
    const destination = data;
    fs.copyFile(filePath, destination, (err) => {
      if (err) return handleError(err);
      console.log("File copied successfully");
    });
    break;

  case "delete":
    fs.unlink(filePath, (err) => {
      if (err) return handleError(err);
      console.log("File deleted successfully");
    });
    break;

  case "list":
    fs.readdir(filePath, (err, files) => {
      if (err) return handleError(err);
      console.log(files);
    });
    break;

  default:
    console.log("Invalid command");
}
