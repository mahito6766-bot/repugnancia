const media = matchMedia('(hover: hover) and (pointer: fine)');
const cursor = document.createElement('img');
cursor.src = new URL('../public/olho.gif', import.meta.url).href;
cursor.alt = '';
cursor.setAttribute('aria-hidden', 'true');
cursor.id = 'cursor-olho';
document.body.append(cursor);
let ready = false;
cursor.addEventListener('load', () => { ready = true; });
if (cursor.complete && cursor.naturalWidth) ready = true;
function hide() { document.documentElement.classList.remove('cursor-olho-ativo'); }
window.addEventListener('pointermove', event => {
  if (!ready || !media.matches || event.pointerType !== 'mouse') { hide(); return; }
  cursor.style.transform = `translate3d(${event.clientX - 2}px, ${event.clientY}px, 0)`;
  document.documentElement.classList.add('cursor-olho-ativo');
}, {passive:true});
document.documentElement.addEventListener('pointerleave', hide);
window.addEventListener('blur', hide);
document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
media.addEventListener('change', hide);
