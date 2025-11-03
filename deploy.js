const ftp = require('basic-ftp');
const fs = require('fs');
const path = require('path');

// Configuration - Replace with your GoDaddy FTP credentials
const config = {
  host: process.env.FTP_HOST || 'ftp.yourdomain.com', // Your FTP hostname
  user: process.env.FTP_USER || 'your-ftp-username',
  password: process.env.FTP_PASSWORD || 'your-ftp-password',
  secure: false, // Set to true if using FTPS
};

// Files to upload
const filesToUpload = [
  'index.html',
  'checkin.html',
  'lexa.html',
  'about.html',
  'careers.html',
  'contact.html',
  'investing.html',
  'portfolio.html',
  'styles.css',
  'app.js',
];

async function deploy() {
  const client = new ftp.Client();
  client.ftp.verbose = true;

  try {
    console.log('🔄 Connecting to FTP server...');
    await client.access(config);
    console.log('✅ Connected successfully!');

    // Navigate to public_html directory
    console.log('📁 Navigating to public_html...');
    await client.cd('public_html');
    console.log('✅ In public_html directory');

    // Upload files
    console.log('📤 Uploading files...');
    for (const file of filesToUpload) {
      if (fs.existsSync(file)) {
        console.log(`  Uploading ${file}...`);
        await client.uploadFrom(file, file);
        console.log(`  ✅ ${file} uploaded successfully`);
      } else {
        console.log(`  ⚠️  ${file} not found, skipping...`);
      }
    }

    console.log('\n🎉 Deployment completed successfully!');
    console.log('🌐 Your website should be live now!');
  } catch (err) {
    console.error('❌ Deployment failed:', err);
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();

