const fs = require('fs');
const https = require('https');
const path = require('path');

const destDir = path.join(__dirname, 'public', 'skills');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const logos = {
  'davinci.png': 'https://upload.wikimedia.org/wikipedia/commons/4/4d/DaVinci_Resolve_Studio.png',
  'fcp.png': 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Final_Cut_Pro_X_Icon.png',
  'illustrator.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Adobe_Illustrator_CC_icon.svg/512px-Adobe_Illustrator_CC_icon.svg.png',
  'capcut.png': 'https://lf16-web-buz.capcut.com/obj/capcut-web-buz-us/pwa/512.png',
  'canva.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Canva_logo.svg/512px-Canva_logo.svg.png',
  'creative-cloud.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Adobe_Creative_Cloud_logo.svg/512px-Adobe_Creative_Cloud_logo.svg.png'
};

function download(fileName, url) {
  const filePath = path.join(destDir, fileName);
  const file = fs.createWriteStream(filePath);
  
  // Custom headers to avoid forbidden 403 errors from some servers
  const options = new URL(url);
  const requestOptions = {
    host: options.hostname,
    path: options.pathname + options.search,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
    }
  };

  https.get(requestOptions, function(response) {
    if (response.statusCode === 301 || response.statusCode === 302) {
      // Handle redirect
      download(fileName, response.headers.location);
      return;
    }
    
    if (response.statusCode !== 200) {
      console.error(`Failed to download ${fileName}: Status Code ${response.statusCode}`);
      return;
    }
    
    response.pipe(file);
    file.on('finish', function() {
      file.close();
      console.log(`Downloaded ${fileName} successfully!`);
    });
  }).on('error', function(err) {
    fs.unlink(filePath, () => {});
    console.error(`Error downloading ${fileName}:`, err.message);
  });
}

for (const [name, url] of Object.entries(logos)) {
  download(name, url);
}
