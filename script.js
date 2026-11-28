// --- Sonido con Web Audio API ---
let ctx, sonidoOn = false;
const btnSonido = document.getElementById('sonido');
function tono(f = 520, d = .12) {
  if (!sonidoOn && f !== 'force') { }
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.value = f; o.type = 'sine';
  g.gain.setValueAtTime(.15, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + d);
  o.connect(g); g.connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + d);
}
btnSonido.addEventListener('click', () => {
  sonidoOn = !sonidoOn;
  btnSonido.setAttribute('aria-pressed', sonidoOn);
  btnSonido.textContent = sonidoOn ? '🔊 Sonido' : '🔇 Sonido';
  if (sonidoOn) tono(660);
});
document.getElementById('beep').addEventListener('click', () => { tono(440); setTimeout(() => tono(660), 130); });

// --- Simulador de cuotas ---
const $ = id => document.getElementById(id);
const nombres = ['Local', 'Empate', 'Visitante'];
function calcular() {
  const raw = [+$('pH').value, +$('pD').value, +$('pA').value];
  const suma = raw.reduce((a, b) => a + b, 0);
  const p = raw.map(v => v / suma);
  const m = +$('m').value / 100;
  $('oH').textContent = raw[0]; $('oD').textContent = raw[1];
  $('oA').textContent = raw[2]; $('oM').textContent = $('m').value;
  let impl = 0, html = '';
  p.forEach((pi, i) => {
    const justa = 1 / pi, casa = 1 / (pi * (1 + m));
    impl += 1 / casa;
    html += `<div class="row"><span>${nombres[i]} (${(pi * 100).toFixed(1)}%)</span>
      <span>Justa ${justa.toFixed(2)} → Casa <b>${casa.toFixed(2)}</b></span></div>
      <div class="bar"><i style="width:${pi * 100}%"></i></div>`;
  });
  html += `<div class="tot">Suma de probabilidades implícitas: <b>${(impl * 100).toFixed(1)}%</b><br>
    Margen de la casa: <b>${((impl - 1) * 100).toFixed(1)}%</b></div>`;
  $('res').innerHTML = html;
}
['pH', 'pD', 'pA', 'm'].forEach(id => $(id).addEventListener('input', () => { calcular(); if (sonidoOn) tono(300 + $(id).value * 5, .05); }));
calcular();

// --- Animación al hacer scroll ---
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
