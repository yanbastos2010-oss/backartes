const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Update font size of "ÚLTIMA CHANCE"
html = html.replace(
  '<span class="bg-primary text-white px-2 sm:px-4 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold uppercase flex items-center gap-1 whitespace-nowrap shadow-elevated">',
  '<span class="bg-primary text-white px-2.5 sm:px-4 py-1 rounded-lg text-[9px] sm:text-[11px] font-black tracking-tight uppercase flex items-center gap-1 whitespace-nowrap shadow-elevated">'
);

// Update button font size
html = html.replace(
  '<button class="w-full text-base md:text-lg py-5 md:py-6 rounded-xl font-bold bg-primary text-white hover:bg-primary-dark transition-all animate-pulse-slow shadow-green-lg" id="complete-plan-btn">',
  '<button class="w-full text-lg md:text-xl py-5 md:py-6 rounded-xl font-black tracking-tight bg-primary text-white hover:bg-primary-dark transition-all animate-pulse-slow shadow-green-lg" id="complete-plan-btn">'
);

// Update link
html = html.replace(
  "window.location.href = 'https://ggcheckout.app/checkout/v5/IUteR2HzxCUL9WTTbVCa';",
  "window.location.href = 'https://ggcheckout.app/checkout/v5/y6YzXJ1xKh9ReTf8QI9A';"
);

fs.writeFileSync('index.html', html);
console.log('Done');
