/* =========================================================
   Tus datos, tus derechos · Comportamiento de la página
   ========================================================= */
(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const menu = document.getElementById('menu');
  const menuBtn = document.getElementById('menuBtn');
  const subir = document.getElementById('subir');
  const progreso = document.getElementById('progreso');

  /* ---------- 1. Menú móvil ---------- */
  function alternarMenu(abrir) {
    menu.classList.toggle('abierto', abrir);
    menuBtn.setAttribute('aria-expanded', String(abrir));
    menuBtn.querySelector('i').className = abrir ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  menuBtn.addEventListener('click', () => alternarMenu(!menu.classList.contains('abierto')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => alternarMenu(false)));

  /* ---------- 2. Scroll: nav, barra de progreso y botón "subir" ---------- */
  function alDesplazar() {
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scrolled', y > 20);
    subir.classList.toggle('visible', y > 600);
    progreso.style.width = (total > 0 ? (y / total) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', alDesplazar, { passive: true });
  alDesplazar();

  /* ---------- 3. Resaltar en el menú la sección visible ---------- */
  const enlaces = menu.querySelectorAll('a');
  if ('IntersectionObserver' in window) {
    const espia = new IntersectionObserver((entradas) => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => espia.observe(s));
  }

  /* ---------- 4. Contador numérico animado ---------- */
  function contar(el) {
    const meta = parseInt(el.dataset.contar, 10);
    const duracion = 1600;
    const inicio = performance.now();
    function paso(ahora) {
      const t = Math.min((ahora - inicio) / duracion, 1);
      el.textContent = Math.round(meta * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  /* ---------- 5. Animar barras y marcador de correlación ---------- */
  function animarDatos(zona) {
    zona.querySelectorAll('[data-valor]').forEach(b => { b.style.width = b.dataset.valor + '%'; });
    zona.querySelectorAll('[data-pos]').forEach(m => { m.style.left = m.dataset.pos + '%'; });
    zona.querySelectorAll('[data-contar]').forEach(contar);
  }
  function mostrarValoresFinales() {
    document.querySelectorAll('[data-valor]').forEach(b => { b.style.width = b.dataset.valor + '%'; });
    document.querySelectorAll('[data-pos]').forEach(m => { m.style.left = m.dataset.pos + '%'; });
    document.querySelectorAll('[data-contar]').forEach(c => { c.textContent = c.dataset.contar; });
  }

  /* ---------- 6. Aparición de elementos al hacer scroll ---------- */
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('visible');
        animarDatos(e.target);
        observador.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.revelar').forEach(el => observador.observe(el));
  } else {
    mostrarValoresFinales();
  }

  /* ---------- 7. Brillo que sigue al cursor en las tarjetas ---------- */
  document.querySelectorAll('.vidrio').forEach(tarjeta => {
    tarjeta.addEventListener('pointermove', (ev) => {
      const r = tarjeta.getBoundingClientRect();
      tarjeta.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      tarjeta.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  /* ---------- 8. Ejemplo interactivo de permiso ---------- */
  const respuesta = document.getElementById('permisoResp');
  const mensajes = {
    mal: 'Cuidado: una linterna no necesita tus contactos para funcionar. Revisa para qué pide cada permiso una app.',
    bien: 'Buena decisión. Concede solo los permisos que la app necesita para cumplir su función.'
  };
  document.querySelectorAll('.permiso__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.resultado;
      respuesta.textContent = mensajes[r];
      respuesta.className = 'permiso__resp ' + r;
    });
  });
})();
