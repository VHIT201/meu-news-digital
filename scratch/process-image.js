const sharp = require('sharp');
const path = require('path');

const inputPath = 'public/images/zalo-mini/rectangle-2.png';
const outputPath = 'public/images/zalo-mini/rectangle-2.png'; // Overwrite

async function processImage() {
  try {
    console.log('Processing image...');
    await sharp(inputPath)
      .resize(1200, 630, {
        fit: 'cover',
        position: 'center'
      })
      .toFile(outputPath + '.tmp');
    
    // Replace original with processed
    const fs = require('fs');
    fs.renameSync(outputPath + '.tmp', outputPath);
    console.log('Image processed successfully: 1200x630');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

processImage();
