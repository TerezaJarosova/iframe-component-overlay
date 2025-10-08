/* Výchozí velikost obsahu iframe */
const contentWidth = 600;
const contentHeight = 350;

/* Přizpůsobení iframe velikosti rodiče při zachování poměru stran */
function stretchIframes() {
  document.querySelectorAll('.grid-item iframe').forEach(iframe => {
    const { offsetWidth: parentWidth, offsetHeight: parentHeight } = iframe.parentElement;

    /* Výpočet měřítka podle rodiče a zachovávání viditelného obsahu */
    const scaleFactor = Math.min(parentWidth / contentWidth, parentHeight / contentHeight);

    iframe.style.transform = `scale(${scaleFactor})`;
    iframe.style.transformOrigin = 'top left';
    iframe.style.width = `${contentWidth}px`;
    iframe.style.height = `${contentHeight}px`;
  });
}

/* Spuštění funkce stretchIframes při načtení stránky a změně velikosti okna */
window.addEventListener('load', stretchIframes);
window.addEventListener('resize', stretchIframes);
