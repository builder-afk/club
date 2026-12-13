const fs = require('fs');
const path = '/Users/kunalverma/Downloads/khanujagarments-main/src/data/products.ts';
let content = fs.readFileSync(path, 'utf8');

// Brand assignments based on product type/category
const brandMap = {
  'prod-01': 'manyavar',      // Zari Chanderi Kurta - ethnic
  'prod-02': 'peter-england', // Linen Mandarin Shirt - men
  'prod-03': 'libas',         // Chikankari Anarkali - ethnic women
  'prod-04': 'manyavar',      // Raw Silk Bundi Jacket - ethnic men
  'prod-05': 'manyavar',      // Kids Jacquard Silk - kids ethnic
  'prod-06': 'global-desi',   // Tiered Linen Shirt-Dress - western women
  'prod-07': 'manyavar',      // Banarasi Saree - ethnic
  'prod-08': 'manyavar',      // Embroidered Cotton Kurta - men ethnic
  'prod-09': 'libas',         // Block-Printed Mulmul Kurti - ethnic women
  'prod-10': 'allen-solly',   // Double-Breasted Co-ord - western women
  'prod-11': 'biba',          // Girls Festive Lehenga - kids ethnic
  'prod-12': 'allen-solly',   // Camp Collar Resort Co-ord - men casual
  'prod-13': 'manyavar',      // Kanjeevaram Saree - ethnic
  'prod-14': 'libas',         // Chikankari Anarkali - ethnic women
  'prod-15': 'libas',         // Floral Organza Saree - ethnic women
  'prod-16': 'peter-england', // men shirt
  'prod-17': 'biba',          // ethnic women
  'prod-18': 'us-polo',       // casual men
  'prod-19': 'libas',         // ethnic women
  'prod-20': 'manyavar',      // ethnic men
  'prod-21': 'peter-england', // men formal
  'prod-22': 'biba',          // ethnic women
  'prod-23': 'allen-solly',   // western casual
  'prod-24': 'biba',          // ethnic women
  'prod-25': 'monte-carlo',   // winter wear
  'prod-26': 'peter-england', // men formal
  'prod-27': 'global-desi',   // western women
  'prod-28': 'manyavar',      // ethnic
  'prod-29': 'us-polo',       // casual
  'prod-30': 'libas',         // ethnic women
  'prod-31': 'monte-carlo',   // winter
  'prod-32': 'biba',          // ethnic kids/women
  'prod-33': 'global-desi',   // western women
  'prod-34': 'allen-solly',   // casual
  'prod-35': 'peter-england', // men
  'prod-36': 'us-polo',       // casual
  'prod-37': 'monte-carlo',   // winter
  'prod-38': 'libas',         // ethnic women
  'prod-39': 'us-polo',       // casual
  'prod-40': 'monte-carlo',   // winter
  'prod-41': 'global-desi',   // western women
  'prod-42': 'biba',          // ethnic
  'prod-43': 'allen-solly',   // casual
  'prod-44': 'peter-england', // men
};

// For each product, add brand after inStockNotice
for (const [prodId, brand] of Object.entries(brandMap)) {
  // Find the pattern: id: 'prod-XX', ... inStockNotice: '...',
  const idPattern = `id: '${prodId}',`;
  const idIdx = content.indexOf(idPattern);
  if (idIdx === -1) continue;
  
  // Find the next "inStockNotice:" after this product's id
  const inStockIdx = content.indexOf('inStockNotice:', idIdx);
  if (inStockIdx === -1) continue;
  
  // Find the end of inStockNotice line (the closing quote and comma)
  const lineEnd = content.indexOf('\n', inStockIdx);
  if (lineEnd === -1) continue;
  
  const inStockLine = content.substring(inStockIdx, lineEnd);
  
  // Check if brand is already added
  const nextLine = content.substring(lineEnd, lineEnd + 50);
  if (nextLine.includes('brand:')) continue;
  
  // Insert brand after the inStockNotice line
  content = content.substring(0, lineEnd) + `\n    brand: '${brand}',` + content.substring(lineEnd);
}

fs.writeFileSync(path, content, 'utf8');
console.log('Done adding brands to products.');
