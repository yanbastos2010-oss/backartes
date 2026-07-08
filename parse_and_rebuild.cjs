const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// The original file is somewhat broken because of our seds. Let me fetch the original from the file tree? No, git checkout failed.
// I can just extract what's currently in `index.html`.

const headerEnd = html.indexOf('<main class="min-h-screen">') + '<main class="min-h-screen">'.length;
const topBlock = html.substring(0, headerEnd);

const ofertaTextStart = html.indexOf('<div class="pt-8 pb-4 bg-gradient-light relative z-10">');
const ofertaTextEnd = html.indexOf('<!-- Plano 2: Completo -->');
let ofertaText = html.substring(ofertaTextStart, ofertaTextEnd);

// we just extract Plano 2 exactly
const plano2Start = html.indexOf('<div class="relative rounded-2xl p-5 md:p-6 w-full glass-card-elevated border-2 border-primary');
const plano2EndBlock = html.substring(plano2Start);
// where does plano 2 end? It ends before `<div class="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>`
const separator = '<div class="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>';
const plano2End = plano2Start + plano2EndBlock.indexOf(separator);
let plano2 = html.substring(plano2Start, plano2End);

// clean up trailing divs from plano 2 string if they belong to the old container
// Let's just find the closing tag of Plano 2 which should be right before the separator, except it has some extra divs from original grid.
// Plano 2 is just one div tree.

const garantiaStart = html.indexOf('<!-- Seção de Garantia de 30 Dias -->');
const garantiaEndBlock = html.substring(garantiaStart);
const depoimentosStart = html.indexOf('<!-- Seção de Depoimentos -->');
// Wait, we deleted depoimentos! Let's find FAQ start.
const faqStart = html.indexOf('<!-- Perguntas Frequentes (FAQ) -->');
let garantia = html.substring(garantiaStart, depoimentosStart !== -1 ? depoimentosStart : faqStart);

const footerStart = html.indexOf('<!-- CTA de Rodapé -->');
if (footerStart === -1) {
  // try to find </main>
}
let faqEnd = html.indexOf('<!-- CTA de Rodapé -->');
if (faqEnd === -1) faqEnd = html.indexOf('<!-- Footer -->');
if (faqEnd === -1) faqEnd = html.indexOf('<!-- Modal de Upsell');
if (faqEnd === -1) faqEnd = html.indexOf('<!-- Script de Lógica Principal -->');
if (faqEnd === -1) faqEnd = html.indexOf('</main>');
let faq = html.substring(faqStart, faqEnd);

// script block
const scriptBody = `
    <script>
      document.addEventListener('DOMContentLoaded', () => {
        // Contador de Tempo Regressivo (07:00 minutos)
        const timerDisplay = document.getElementById('countdown-display');
        let timeRemaining = 7 * 60;
        function updateTimer() {
          if (!timerDisplay) return;
          const minutes = Math.floor(timeRemaining / 60);
          const seconds = timeRemaining % 60;
          timerDisplay.textContent = \`\${String(minutes).padStart(2, '0')}:\${String(seconds).padStart(2, '0')}\`;
          if (timeRemaining <= 0) timeRemaining = 7 * 60;
          else timeRemaining--;
        }
        if(timerDisplay) {
            setInterval(updateTimer, 1000);
            updateTimer();
        }

        // Accordion das Perguntas Frequentes (FAQ)
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
          const trigger = item.querySelector('.faq-trigger');
          const content = item.querySelector('.faq-content');
          if (trigger && content) {
            item.setAttribute('data-state', 'closed');
            trigger.setAttribute('data-state', 'closed');
            content.setAttribute('data-state', 'closed');
            content.style.maxHeight = '0px';
            trigger.addEventListener('click', () => {
              const isOpen = item.getAttribute('data-state') === 'open';
              faqItems.forEach(i => {
                i.setAttribute('data-state', 'closed');
                const t = i.querySelector('.faq-trigger');
                const c = i.querySelector('.faq-content');
                if (t) t.setAttribute('data-state', 'closed');
                if (c) {
                  c.setAttribute('data-state', 'closed');
                  c.style.maxHeight = '0px';
                  c.style.paddingBottom = '0px';
                }
              });
              if (!isOpen) {
                item.setAttribute('data-state', 'open');
                trigger.setAttribute('data-state', 'open');
                content.setAttribute('data-state', 'open');
                content.style.maxHeight = \`\${content.scrollHeight}px\`;
                content.style.paddingBottom = '1.25rem';
              }
            });
          }
        });

        const completePlanBtn = document.getElementById('complete-plan-btn');
        if (completePlanBtn) {
          completePlanBtn.addEventListener('click', () => {
            window.location.href = 'https://ggcheckout.app/checkout/v5/IUteR2HzxCUL9WTTbVCa';
          });
        }
      });
    </script>
  </body>
</html>
`;

// wait, plano2 string has extra trailing </div>s. We can just use string matching to find the last </div> before the separator that actually belongs to the card. Or we can just count open/close tags? It's simpler to just output the exact plan structure we want. Let's do a simple count.
let p2 = plano2;
let open = 0;
let validLength = 0;
for(let i=0; i<p2.length; i++) {
   if (p2.substring(i, i+4) === '<div') open++;
   else if (p2.substring(i, i+5) === '</div') open--;
   if (open === 0 && i > 0 && p2.substring(i-1, i+5) === '</div>') {
      validLength = i + 5;
      break;
   }
}
if (validLength > 0) {
   p2 = p2.substring(0, validLength);
}

// remove anything that might have been accidentally left from depoimentos or other stuff
if (garantia.indexOf('<!-- Seção de Depoimentos') !== -1) {
    garantia = garantia.substring(0, garantia.indexOf('<!-- Seção de Depoimentos'));
}

const newHTML = 
topBlock + '\n' +
ofertaText + '\n' +
'      <section class="py-8 md:py-12 bg-section-light px-4 relative" id="oferta">\n' +
'        <div class="container max-w-sm mx-auto">\n' +
p2 + '\n' +
'        </div>\n' +
'      </section>\n' +
garantia + '\n' +
faq + '\n' +
'    </main>\n' +
scriptBody;

fs.writeFileSync('index.html', newHTML);
console.log('done');
