const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {
  cards.forEach(card => {
    if (card.classList.contains('show')) return;

    const position = card.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
      card.classList.add('show');
    }
  });
});

window.dispatchEvent(new Event('scroll'));