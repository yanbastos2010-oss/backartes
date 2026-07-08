const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');
content = content.replace('      <!-- Seção de Garantia de 30 Dias -->',
`        </div>
      </section>

      <!-- Seção de Garantia de 30 Dias -->`);
fs.writeFileSync('index.html', content);
