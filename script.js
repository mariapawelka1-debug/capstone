document.querySelectorAll('.selectable').forEach((card) => {
  card.addEventListener('click', () => {
    const group = card.parentElement;
    if (!group) return;
    group.querySelectorAll('.selectable').forEach((el) => el.classList.remove('selected'));
    card.classList.add('selected');
  });
});
