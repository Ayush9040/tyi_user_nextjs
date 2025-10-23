const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// List of images to convert to WebP
const imagesToConvert = [
  'personal-counselling.png',
  'yoga-psychotherapy.png', 
  'approach-1-19af5c.png',
  'approach-2-27a242.png',
  'approach-3-3f0f78.png',
  'approach-4-97348c.png',
  'bottom-bg.png',
  'unique-approach.png',
  'testimonial-person-231c05.png'
];

const inputDir = './public/assets/images';
const outputDir = './public/assets/images';

async function convertToWebP() {
  console.log('Starting WebP conversion...');
  
  for (const imageName of imagesToConvert) {
    const inputPath = path.join(inputDir, imageName);
    const outputName = imageName.replace('.png', '.webp');
    const outputPath = path.join(outputDir, outputName);
    
    try {
      // Check if input file exists
      if (!fs.existsSync(inputPath)) {
        console.log(`⚠️  Input file not found: ${inputPath}`);
        continue;
      }
      
      // Convert to WebP with high quality
      await sharp(inputPath)
        .webp({ quality: 90, effort: 6 })
        .toFile(outputPath);
      
      console.log(`✅ Converted: ${imageName} → ${outputName}`);
    } catch (error) {
      console.error(`❌ Error converting ${imageName}:`, error.message);
    }
  }
  
  console.log('WebP conversion completed!');
}

convertToWebP();
