const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');
content = content.replace('            <!-- Plano 2: Completo -->',
`      <section class="py-8 md:py-12 bg-section-light px-4 relative" id="oferta">
        <div class="container max-w-sm mx-auto">
          <!-- Plano 2: Completo -->`);
fs.writeFileSync('index.html', content);
