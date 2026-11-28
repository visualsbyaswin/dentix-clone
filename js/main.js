(() => {
  const dialog = document.querySelector('[data-dialog]');
  const closeDialog = document.querySelector('[data-dialog-close]');
  const bookingButtons = document.querySelectorAll('[data-booking]');
  const bookingForm = document.querySelector('[data-booking-form]');
  const status = document.querySelector('[data-form-status]');
  const track = document.querySelector('[data-team-track]');
  const prev = document.querySelector('[data-team-prev]');
  const next = document.querySelector('[data-team-next]');
  let currentSlide = 0;

  const openBooking = (event) => {
    event.preventDefault();
    window.location.href = 'contacts.html';
  };

  bookingButtons.forEach((button) => button.addEventListener('click', openBooking));
  closeDialog?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  bookingForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = new FormData(bookingForm).get('name')?.toString().trim() || 'there';
    status.textContent = `Thank you, ${name}. Your appointment request has been received.`;
    bookingForm.reset();
  });

  const updateTeam = () => {
    if (!track) return;
    const card = track.querySelector('.team-card');
    if (!card) return;
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
    const viewport = track.parentElement.clientWidth;
    const cardWidth = card.getBoundingClientRect().width + gap;
    const visible = Math.max(1, Math.floor((viewport + gap) / cardWidth));
    const maximum = Math.max(0, track.children.length - visible);
    currentSlide = Math.max(0, Math.min(currentSlide, maximum));
    track.style.transform = `translateX(${-currentSlide * cardWidth}px)`;
    prev.disabled = currentSlide === 0;
    next.disabled = currentSlide === maximum;
  };

  prev?.addEventListener('click', () => { currentSlide -= 1; updateTeam(); });
  next?.addEventListener('click', () => { currentSlide += 1; updateTeam(); });
  window.addEventListener('resize', updateTeam);
  window.addEventListener('load', updateTeam);
})();
