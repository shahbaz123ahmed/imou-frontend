const path = require('path');

const artifactDir = `C:\\Users\\aman\\.gemini\\antigravity-ide\\brain\\ca4e17f7-bcb4-4229-9782-0a2c7183ad34`;
const testPaths = [
  '///C:/Users/aman/.gemini/antigravity-ide/brain/ca4e17f7-bcb4-4229-9782-0a2c7183ad34/detailed_product_card_1781255829538.png',
  '////C:/Users/aman/.gemini/antigravity-ide/brain/ca4e17f7-bcb4-4229-9782-0a2c7183ad34/detailed_product_card_1781255829538.png',
  '//C:/Users/aman/.gemini/antigravity-ide/brain/ca4e17f7-bcb4-4229-9782-0a2c7183ad34/detailed_product_card_1781255829538.png',
  '/c/Users/aman/.gemini/antigravity-ide/brain/ca4e17f7-bcb4-4229-9782-0a2c7183ad34/detailed_product_card_1781255829538.png',
  '/C/Users/aman/.gemini/antigravity-ide/brain/ca4e17f7-bcb4-4229-9782-0a2c7183ad34/detailed_product_card_1781255829538.png'
];

testPaths.forEach(p => {
  const resolved = path.resolve(p);
  const isWithin = resolved.toLowerCase().startsWith(artifactDir.toLowerCase());
  const isWithinExact = resolved.startsWith(artifactDir);
  console.log(`Path: ${p}\n  Resolved: ${resolved}\n  Within (Case-Insensitive): ${isWithin}\n  Within (Exact): ${isWithinExact}\n`);
});
