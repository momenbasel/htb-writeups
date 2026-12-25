(() => {
  const article = document.querySelector('#main-content > main');
  const controls = document.getElementById('reading-options');
  if (!article || !controls) return;

  const size = controls.querySelector('select');
  const wrap = controls.querySelector('input');
  const storageKey = 'htb-writeups.reading';
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.size === 'large' || saved?.size === 'larger') size.value = saved.size;
    wrap.checked = saved?.wrap === true;
  } catch {
    controls.title = 'Reading preferences are available for this page only.';
  }

  function applyPreferences() {
    article.dataset.readingSize = size.value;
    article.classList.toggle('wrap-lines', wrap.checked);
  }

  article.before(controls);
  controls.hidden = false;
  applyPreferences();
  controls.addEventListener('change', () => {
    applyPreferences();
    try {
      localStorage.setItem(storageKey, JSON.stringify({ size: size.value, wrap: wrap.checked }));
    } catch {
      controls.title = 'Reading preferences are available for this page only.';
    }
  });

  if (!window.ResizeObserver) return;
  const observer = new ResizeObserver(entries => {
    for (const { target } of entries) {
      if (target.scrollWidth > target.clientWidth) target.tabIndex = 0;
      else target.removeAttribute('tabindex');
    }
  });
  article.querySelectorAll('.table-wrapper, div.highlight').forEach(element => observer.observe(element));
})();
