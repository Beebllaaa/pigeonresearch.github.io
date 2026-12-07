(() => {
  const tracks = document.body.dataset.ambient.split(',');
  const audio = new Audio();
  audio.preload = 'none';
  audio.volume = 0.45;
  let index = 0;
  let enabled = false;
  audio.src = tracks[index];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ambient-toggle';
  button.textContent = '♪ Sound on';
  button.setAttribute('aria-pressed', 'false');
  document.body.appendChild(button);
  function update() {
    button.textContent = enabled ? '♪ Sound off' : '♪ Sound on';
    button.setAttribute('aria-pressed', String(enabled));
  }
  button.addEventListener('click', async () => {
    if (enabled) { audio.pause(); enabled = false; update(); return; }
    try { await audio.play(); enabled = true; update(); }
    catch (error) { enabled = false; update(); button.textContent = '♪ Sound unavailable'; }
  });
  audio.addEventListener('ended', async () => {
    if (!enabled) return;
    index = (index + 1) % tracks.length;
    audio.src = tracks[index];
    try { await audio.play(); } catch (error) { enabled = false; update(); }
  });
  audio.addEventListener('error', () => { enabled = false; update(); button.textContent = '♪ Sound unavailable'; });
})();
