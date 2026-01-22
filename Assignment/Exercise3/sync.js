const fs = require("fs");
const path = require("path");

function syncDirectories(sourceDir, targetDir) {
  try {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir);
      console.log("Destination directory created");
    }

    const sourceFiles = fs.readdirSync(sourceDir);

    sourceFiles.forEach((file) => {
      const sourcePath = path.join(sourceDir, file);
      const targetPath = path.join(targetDir, file);

      try {
        if (!fs.existsSync(targetPath)) {
          fs.copyFileSync(sourcePath, targetPath);
          console.log(`Copied: ${file}`);
        }
      } catch (err) {
        console.error(`Error copying ${file}:`, err.message);
      }
    });

  } catch (err) {
    console.error("Directory synchronization failed:", err.message);
  }
}

// Provide source and destination folders here
syncDirectories("sourceFolder", "backupFolder");
