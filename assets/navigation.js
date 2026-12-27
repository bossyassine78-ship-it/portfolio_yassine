(() => {
  const bar = document.querySelector('.mast');
  const button = bar.querySelector('button');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  bar.querySelector('nav').addEventListener('click', () => setOpen(false));
  bar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!bar.contains(event.target)) setOpen(false);
  });
  bar.classList.add('ready');
})();
