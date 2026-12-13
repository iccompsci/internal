(() => {
  const opener = document.getElementById('contact-open');
  const dialog = document.getElementById('contact-dialog');
  const invitation = document.getElementById('contact-invitation');
  if (!opener || !dialog || !invitation || typeof dialog.showModal !== 'function') return;
  dialog.prepend(invitation);
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-controls', 'contact-dialog');
  opener.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
  });
  dialog.addEventListener('close', () => opener.focus());
})();
