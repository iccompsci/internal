(() => {
  const opener = document.getElementById('contact-open');
  const dialog = document.getElementById('contact-dialog');
  const invitation = document.getElementById('contact-invitation');
  if (!opener || !dialog || !invitation || typeof dialog.showModal !== 'function') return;
  dialog.append(invitation);
  opener.hidden = false;
  opener.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('close', () => opener.focus());
})();
