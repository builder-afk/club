const fs = require('fs');
const path = '/Users/kunalverma/Downloads/khanujagarments-main/src/data/products.ts';
let content = fs.readFileSync(path, 'utf8');

const brandAssignments = {
  'prod-01': 'manyavar',
  'prod-02': 'peter-england',
  'prod-03': 'libas',
  'prod-04': 'manyavar',
  'prod-05': 'fabindia',
  'prod-06': 'global-desi',
  'prod-07': 'manyavar',
  'prod-08': 'manyavar',
  'prod-09': 'libas',
  'prod-10': 'allen-solly',
  'prod-11': 'biba',
  'prod-12': 'allen-solly',
  'prod-13': 'fabindia',
  'prod-14': 'libas',
  'prod-15': 'w-for-woman',
  'prod-16': 'peter-england',
  'prod-17': 'biba',
  'prod-18': 'us-polo',
  'prod-19': 'w-for-woman',
  'prod-20': 'louis-philippe',
  'prod-21': 'peter-england',
  'prod-22': 'biba',
  'prod-23': 'allen-solly',
  'prod-24': 'w-for-woman',
  'prod-25': 'monte-carlo',
  'prod-26': 'raymond',
  'prod-27': 'global-desi',
  'prod-28': 'mufti',
  'prod-29': 'us-polo',
  'prod-30': 'aurelia',
  'prod-31': 'monte-carlo',
  'prod-32': 'flying-machine',
  'prod-33': 'global-desi',
  'prod-34': 'louis-philippe',
  'prod-35': 'raymond',
  'prod-36': 'us-polo',
  'prod-37': 'monte-carlo',
  'prod-38': 'aurelia',
  'prod-39': 'mufti',
  'prod-40': 'raymond',
};

for (const [prodId, brand] of Object.entries(brandAssignments)) {
  const idPattern = `id: '${prodId}',`;
  const idIdx = content.indexOf(idPattern);
  if (idIdx === -1) continue;

  const inStockIdx = content.indexOf('inStockNotice:', idIdx);
  if (inStockIdx === -1) continue;

  const brandIdx = content.indexOf('brand:', inStockIdx);
  if (brandIdx !== -1 && brandIdx - inStockIdx < 200) {
    const quoteStart = content.indexOf("'", brandIdx);
    const quoteEnd = content.indexOf("'", quoteStart + 1);
    content = content.substring(0, quoteStart + 1) + brand + content.substring(quoteEnd);
  }
}

fs.writeFileSync(path, content, 'utf8');
console.log('Successfully updated product brand assignments for 16 brands.');
