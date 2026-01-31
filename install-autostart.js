const fs = require('fs');
const path = require('path');

const installAutostart = () => {
  const os = require('os');
  const platform = os.platform();

  if (platform === 'darwin') {
    // macOS
    const plistContent = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.chores.server</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/local/bin/node</string>
        <string>${path.join(__dirname, 'server.js')}</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
</dict>
</plist>`;

    const plistPath = path.join(process.env.HOME, 'Library', 'LaunchAgents', 'com.chores.server.plist');
    fs.writeFileSync(plistPath, plistContent);
    console.log(`Launch agent created: ${plistPath}`);
    console.log('Server will start automatically on login');

  } else if (platform === 'linux') {
    // Raspberry Pi
    const serviceContent = `[Unit]
Description=Chores Server
After=network.target

[Service]
ExecStart=/usr/bin/node ${path.join(__dirname, 'server.js')}
Restart=always
User=pi
Group=pi
Environment=PATH=/usr/bin/node
WorkingDirectory=${__dirname}

[Install]
WantedBy=multi-user.target`;

    const servicePath = '/etc/systemd/system/chores-server.service';
    fs.writeFileSync(servicePath, serviceContent);
    console.log(`Systemd service created: ${servicePath}`);
    console.log('Server will start automatically on boot');
    console.log('Run: sudo systemctl enable chores-server && sudo systemctl start chores-server');
  } else {
    console.log('Automatic startup configuration not supported for this platform');
    console.log('Please configure server to start automatically using your system tools');
  }
};

installAutostart();
