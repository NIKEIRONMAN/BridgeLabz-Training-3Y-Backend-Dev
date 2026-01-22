const fs = require("fs");

const command = process.argv[2];
const fileName = process.argv[3];
const data = process.argv[4];

switch (command) {
  case "read":
    console.log(fs.readFileSync(fileName, "utf8"));
    break;

  case "write":
    fs.writeFileSync(fileName, data);
    console.log("File written successfully");
    break;

  case "copy":
    fs.copyFileSync(fileName, data);
    console.log("File copied successfully");
    break;

  case "delete":
    fs.unlinkSync(fileName);
    console.log("File deleted successfully");
    break;

  case "list":
    console.log(fs.readdirSync(fileName));
    break;

  default:
    console.log("Invalid command");
}
