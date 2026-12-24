(() => {
  const menu = document.querySelector('.edition');
  function dismiss(event) {
    if (!menu.contains(event.target)) menu.open = false;
  }
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
