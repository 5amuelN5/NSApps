// Sobre mí: el CV dentro del cubículo. Une la escena 3D con la navegación por secciones
// y con una versión en texto (panel de lectura en el móvil y contenido para lectores de pantalla).
import { createCubiculo } from './cubiculo.js';
import { SECTIONS, ABOUT, JOBS, SKILLS, STUDY, monthName, since } from './cv.js';

const WHERE = ['', 'Pantalla izquierda', 'Pantalla derecha', 'Corcho', 'Folio junto al teclado'];

function readingHTML() {
  const tags = t => `<ul class="tags">${t.map(x => `<li>${x}</li>`).join('')}</ul>`;
  return [
    `<section class="cv-sec" data-i="0" aria-label="Vista general">
      <p class="kick">Currículum</p>
      <h2>Mi CV, en un cubículo</h2>
      <p>Cada parte está en un sitio de la mesa. Desliza sobre la escena o elige una sección.</p>
      <div class="cv-index">${SECTIONS.slice(1).map((s, i) => `<button type="button" data-sec="${i + 1}"><b>${String(i + 1).padStart(2, '0')}</b><span>${s.name}<small>${WHERE[i + 1]}</small></span></button>`).join('')}</div>
    </section>`,
    `<section class="cv-sec" data-i="1" aria-label="Sobre mí">
      <p class="kick">01 · Sobre mí</p>
      <h2>${ABOUT.thesis}</h2>
      <p class="lead">${ABOUT.intro}</p>
      ${ABOUT.paras.map(p => `<p>${p}</p>`).join('')}
      <ul class="pillars">${ABOUT.pillars.map(p => `<li><b>${p.t}</b><span>${p.s}</span></li>`).join('')}</ul>
      <dl class="facts">${ABOUT.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}<div><dt>Avance del grado</dt><dd>${ABOUT.degree} %</dd></div></dl>
    </section>`,
    `<section class="cv-sec" data-i="2" aria-label="Experiencia">
      <p class="kick">02 · Experiencia</p>
      <h2>Cuatro posiciones abiertas</h2>
      <ol class="jobs">${JOBS.map(j => `<li style="--c:${j.col}"><p class="when">Desde ${monthName(j.from)} · ${since(j.from)}</p><h3>${j.role}</h3><p class="org">${j.org}</p><p>${j.text}</p>${tags(j.tags)}</li>`).join('')}</ol>
    </section>`,
    `<section class="cv-sec" data-i="3" aria-label="Aptitudes">
      <p class="kick">03 · Aptitudes</p>
      <h2>Mi mapa de calor</h2>
      <p>Tres sectores y dónde he aprendido cada cosa.</p>
      ${SKILLS.map(g => `<h3 style="--c:${g.col}">${g.g}</h3><ul class="skills">${g.items.map(([s, w]) => `<li style="--c:${g.col}">${s}<small>${w}</small></li>`).join('')}</ul>`).join('')}
    </section>`,
    `<section class="cv-sec" data-i="4" aria-label="Formación">
      <p class="kick">04 · Formación</p>
      <h2>${STUDY.degree.t}</h2>
      <p class="org">${STUDY.degree.s} · ${STUDY.degree.d}</p>
      <div class="bar" role="img" aria-label="${STUDY.degree.pct} % del grado completado"><i style="width:${STUDY.degree.pct}%"></i></div>
      <p class="small">${STUDY.degree.pct} % del grado completado · termina en junio de 2027</p>
      <h3>Cursos</h3>
      <ul class="courses">${STUDY.courses.map(c => `<li><b>${c.t}</b><span>${c.s} · ${c.d}</span><em class="${c.live ? 'live' : ''}">${c.live ? 'En curso' : 'Completado'}</em></li>`).join('')}</ul>
      <h3>Certificaciones</h3>
      <ul class="certs">${STUDY.certs.map(c => `<li>${c}</li>`).join('')}</ul>
    </section>`,
  ].join('');
}

export async function create(ctx) {
  const room = await createCubiculo(ctx);
  const $ = s => document.querySelector(s);
  const nav = $('#cv-nav'), read = $('#cv-read'), hint = $('#cv-hint');

  nav.innerHTML = SECTIONS.map((s, i) => `<button type="button" data-sec="${i}" aria-label="${s.name}"><span class="n">${String(i).padStart(2, '0')}</span><span class="t">${s.name}</span><span class="s">${i ? s.name : 'General'}</span></button>`).join('');
  read.innerHTML = readingHTML();
  const btns = [...nav.querySelectorAll('button')], secs = [...read.querySelectorAll('.cv-sec')];
  document.querySelector('[data-ui="sobre-mi"]').addEventListener('click', e => {
    const b = e.target.closest('[data-sec]'); if (b) room.go(+b.dataset.sec);
  });
  hint.addEventListener('click', () => { if (room.zoomed) room.zoomOut(); else if (room.section === 0) room.step(1); });
  const touch = matchMedia('(pointer: coarse)').matches, label = hint.querySelector('.t');
  function hintText() {
    const i = room.section;
    hint.classList.toggle('icon', i === 0 && !touch);
    label.textContent = i === 0 ? 'Desliza para recorrer el CV'
      : room.zoomed ? (touch ? 'Toca para alejar · arrastra para moverte' : 'Haz clic para alejar · arrastra para moverte')
      : (touch ? 'Toca para acercar · desliza para seguir' : 'Haz clic para acercar · desliza para seguir');
  }
  room.onZoom = hintText;

  function sync(i) {
    btns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    secs.forEach((s, k) => s.classList.toggle('on', k === i));
    hintText();
    read.scrollTop = 0;
    if (nav.scrollWidth > nav.clientWidth) btns[i].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }
  room.onSection = sync; sync(0);

  room.key = e => {
    const t = e.target, typing = t && /^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(e.key) || (e.key === ' ' && !typing)) { e.preventDefault(); room.step(1); }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); room.step(-1); }
    else if (e.key === 'Home') room.go(0);
    else if (e.key === 'End') room.go(room.count - 1);
    else if (/^[0-4]$/.test(e.key)) room.go(+e.key);
    else if (e.key === 'Escape') { if (room.zoomed) room.zoomOut(); else if (room.section > 0) room.go(0); else ctx.go('inicio'); }
  };
  return room;
}
