const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(
  '<span class="bg-primary text-white px-4 py-1 rounded-lg text-[10px] font-bold uppercase flex items-center gap-1 whitespace-nowrap shadow-elevated">',
  '<span class="bg-primary text-white px-2 sm:px-4 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold uppercase flex items-center gap-1 whitespace-nowrap shadow-elevated">'
);

html = html.replace(
  'MAIS ESCOLHIDO',
  'ÚLTIMA CHANCE - DESCONTO LIBERADO'
);

fs.writeFileSync('index.html', html);
console.log('Done');
