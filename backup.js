const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const moment = require('moment');

const backup = async () => {
  const db = new sqlite3.Database(
    path.join(__dirname, 'data', 'database.sqlite')
  );

  const backupDir = path.join(__dirname, 'data', 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const backupFile = path.join(backupDir, `backup_${moment().format('YYYYMMDD_HHmmss')}.sqlite`);
  
  // Copy database to backup
  fs.copyFileSync(
    path.join(__dirname, 'data', 'database.sqlite'),
    backupFile
  );

  console.log(`Backup created: ${backupFile}`);

  // Clean up old backups (keep last 7 days)
  const files = fs.readdirSync(backupDir);
  const now = moment();
  
  files.forEach(file => {
    const filePath = path.join(backupDir, file);
    const fileStats = fs.statSync(filePath);
    const fileDate = moment(fileStats.mtime);
    
    if (now.diff(fileDate, 'days') > 7) {
      fs.unlinkSync(filePath);
      console.log(`Deleted old backup: ${file}`);
    }
  });

  db.close();
};

backup();
