const card = document.getElementById('card2');

// Focus při načtení
card.classList.add('initial-focus');

// Odstranění outline při kliknutí mimo kartu
document.addEventListener('click', (e) => {
  if (!card.contains(e.target)) {
    card.classList.remove('initial-focus');
  }
});