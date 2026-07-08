const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(
  '<button class="w-full text-3xl sm:text-4xl md:text-5xl py-6 md:py-8 rounded-xl font-black tracking-tighter bg-primary text-white hover:bg-primary-dark transition-all animate-pulse-slow shadow-green-lg" id="complete-plan-btn">',
  '<button class="w-full text-xl md:text-2xl py-5 md:py-6 rounded-xl font-black tracking-tight bg-primary text-white hover:bg-primary-dark transition-all animate-pulse-slow shadow-green-lg" id="complete-plan-btn">'
);

fs.writeFileSync('index.html', html);
console.log('Done');
