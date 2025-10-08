/* Výběr kontejneru galerie a jeho prvků */
document.querySelectorAll('.gallery-container').forEach(container => {
  const infoBtn = container.querySelector('.info-btn');
  const overlay = container.querySelector('.overlay');
  const closeBtn = container.querySelector('.close-btn');
  const iframe = container.querySelector('iframe');

  /* Přepínání zobrazení a skrytí overlay a souvisejících prvků */
  const toggleOverlay = (show) => {
    overlay.classList.toggle('active', show);
    infoBtn.style.display = show ? 'none' : 'block';
    if (iframe) iframe.style.pointerEvents = show ? 'none' : '';
  };

  /* Spuštění přepínání overlay při kliknutí na tlačítka */
  infoBtn.addEventListener('click', () => toggleOverlay(true));
  closeBtn.addEventListener('click', () => toggleOverlay(false));
});
