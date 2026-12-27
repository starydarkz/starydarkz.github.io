(() => {
  const article = document.querySelector('.single-post');
  if (!article) return;
  const body = article.querySelector('.post-content');
  const toc = article.querySelector('.contents');
  const progress = document.querySelector('.reading-progress');
  const links = [...article.querySelectorAll('.contents a')].map(link => ({
    link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
  })).filter(item => item.heading);
  if (toc) {
    const wide = matchMedia('(min-width: 1024px)');
    const adapt = () => { toc.open = wide.matches; };
    adapt();
    wide.addEventListener('change', adapt);
    toc.addEventListener('click', event => {
      if (!wide.matches && event.target.closest('a')) toc.open = false;
    });
  }
  let active;
  function update() {
    const rect = body.getBoundingClientRect();
    const fraction = (90 - rect.top) / Math.max(1, rect.height - innerHeight + 90);
    progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
    const current = links.findLast(item => item.heading.getBoundingClientRect().top < 130);
    if (current === active) return;
    active?.link.removeAttribute('aria-current');
    active = current;
    if (active) {
      active.link.setAttribute('aria-current', 'location');
      const box = active.link.getBoundingClientRect();
      const bounds = toc.getBoundingClientRect();
      if (box.bottom > bounds.bottom || box.top < bounds.top)
        toc.scrollTop += box.top - bounds.top - bounds.height / 2;
    }
  }
  addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(body);
  addEventListener('resize', update);
  requestAnimationFrame(update);

  body.querySelectorAll('table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', table.querySelector('tr')?.textContent || 'Tabla');
    table.before(wrap);
    wrap.append(table);
  });

  function copyButton(target) {
    const button = document.createElement('button');
    button.textContent = 'Copiar';
    button.setAttribute('aria-live', 'polite');
    button.onclick = async () => {
      const copy = target.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"],.ln,.lnt,span[style*="user-select"]').forEach(el => el.remove());
      try {
        await navigator.clipboard.writeText(copy.textContent);
        button.textContent = '✓ Copiado';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        button.textContent = 'Copia la selección';
      }
      setTimeout(() => { button.textContent = 'Copiar'; }, 2000);
    };
    return button;
  }
  body.querySelectorAll('pre > code').forEach(code => {
    const bar = document.createElement('div');
    bar.className = 'code-bar';
    bar.textContent = (code.dataset.lang || 'Código').toUpperCase();
    bar.append(copyButton(code));
    code.parentElement.before(bar);
  });
  body.querySelectorAll('.ioc code').forEach(code => code.after(copyButton(code)));

  const viewer = document.getElementById('viewer');
  const stage = viewer.querySelector('.viewer-stage');
  const full = stage.querySelector('img');
  const zoom = viewer.querySelector('[data-action=zoom]');
  const images = [...body.querySelectorAll('img')].filter(img => !img.closest('a'));
  let index = 0;
  function magnify(enable) {
    stage.classList.toggle('zoom', enable);
    zoom.textContent = enable ? 'Ajustar' : 'Ampliar';
    stage.scrollTo(0, 0);
  }
  function show(i) {
    index = (i + images.length) % images.length;
    const img = images[index];
    stage.classList.add('pending');
    full.onload = () => stage.classList.remove('pending');
    full.onerror = () => {
      stage.classList.remove('pending');
      full.alt = 'Imagen no disponible · ' + img.alt;
    };
    full.src = img.src;
    full.alt = img.alt;
    viewer.querySelector('p').textContent = (index + 1) + ' / ' + images.length + ' · ' +
      (img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt);
    magnify(false);
    if (!viewer.open) viewer.showModal();
  }
  images.forEach((img, i) => {
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Ampliar imagen ' + (img.alt || i + 1));
    img.tabIndex = 0;
    img.onclick = () => show(i);
    img.onkeydown = event => {
      if (['Enter',' '].includes(event.key)) { event.preventDefault(); show(i); }
    };
  });
  viewer.querySelector('[data-action=close]').onclick = () => viewer.close();
  viewer.querySelector('[data-action=prev]').onclick = () => show(index - 1);
  viewer.querySelector('[data-action=next]').onclick = () => show(index + 1);
  zoom.onclick = () => magnify(!stage.classList.contains('zoom'));
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  };
  let start;
  stage.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
  stage.ontouchend = e => {
    if (!start || stage.classList.contains('zoom')) return;
    const end = e.changedTouches[0];
    const dx = start.clientX - end.clientX;
    if (Math.abs(dx) > Math.max(60, Math.abs(start.clientY - end.clientY))) show(index + Math.sign(dx));
    start = null;
  };
})();
