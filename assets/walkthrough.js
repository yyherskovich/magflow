(() => {
  'use strict';
  const trigger = document.querySelector('[data-pf-tour]');
  if (!trigger || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  const videoId = new URL(trigger.href).searchParams.get('v');
  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'pf-tour-dialog';
  dialog.setAttribute('aria-label', 'PublicationFlow walkthrough');
  dialog.innerHTML = `
    <div class="pf-tour-bar">
      <strong>From ad booking to InDesign</strong>
      <a target="_blank" rel="noopener">Watch on YouTube</a>
      <button type="button" autofocus aria-label="Close video">&times;</button>
    </div>
    <div class="pf-tour-frame"></div>`;
  const player = dialog.querySelector('.pf-tour-frame');
  dialog.querySelector('a').href = trigger.href;
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) player.textContent = '';
  });
  document.body.append(dialog);

  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const frame = document.createElement('iframe');
    frame.title = 'PublicationFlow walkthrough from ad booking to InDesign';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&playsinline=1&rel=0';
    player.textContent = '';
    dialog.showModal();
    player.append(frame);
    event.preventDefault();
  });
})();
