const fs = require("fs");
const readline = require("readline");

const logFilePath = "server.log";
const reportFilePath = "summary_report.txt";

let totalLines = 0;
let errorCount = 0;
let warningCount = 0;
let infoCount = 0;

const logStream = fs.createReadStream(logFilePath);

const rl = readline.createInterface({
  input: logStream,
  crlfDelay: Infinity
});

rl.on("line", (line) => {
  totalLines++;

  if (line.includes("ERROR")) errorCount++;
  else if (line.includes("WARNING")) warningCount++;
  else if (line.includes("INFO")) infoCount++;
});

rl.on("close", () => {
  const report = `
Log File Analysis Report
------------------------
Total Lines   : ${totalLines}
INFO Count    : ${infoCount}
WARNING Count : ${warningCount}
ERROR Count   : ${errorCount}
`;

  fs.writeFile(reportFilePath, report, (err) => {
    if (err) {
      console.error("Error writing report:", err.message);
    } else {
      console.log("Log analysis completed.");
      console.log("Summary report generated:", reportFilePath);
    }
  });
});
