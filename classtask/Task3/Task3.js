const fs = require("fs").promises;
const path = require("path");

const UPLOAD_DIR = "uploads";
const BACKUP_DIR = "backup";
const LOG_FILE = "backup.log";

const DAYS_7 = 7 * 24 * 60 * 60 * 1000;

async function logMessage(message) {
  const log = `${new Date().toISOString()} - ${message}\n`;
  await fs.appendFile(LOG_FILE, log);
}

async function backupAndCleanup() {
  try {
    await fs.mkdir(BACKUP_DIR, { recursive: true });

    const files = await fs.readdir(UPLOAD_DIR);

    for (const file of files) {
      const filePath = path.join(UPLOAD_DIR, file);
      const stats = await fs.stat(filePath);

      const fileAge = Date.now() - stats.mtime.getTime();

      if (fileAge > DAYS_7) {
        await fs.unlink(filePath);
        await logMessage(`Deleted old file: ${file}`);
      } 
      else {
        const timestamp = Date.now();
        const backupFileName = `${timestamp}_${file}`;
        const backupPath = path.join(BACKUP_DIR, backupFileName);

        await fs.copyFile(filePath, backupPath);
        await logMessage(`Backed up file: ${file}`);
      }
    }

    console.log("Backup & cleanup completed successfully.");
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error("Upload directory not found.");
    } else {
      console.error("Error:", err.message);
    }
  }
}

backupAndCleanup();
