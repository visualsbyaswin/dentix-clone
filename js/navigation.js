(() => {
  // Route shared navigation to the matching page from every location.
  document.querySelectorAll('a').forEach((link) => {
    const destination = link.getAttribute('href');
    const routes = { '#top': 'home.html', '#services': 'services.html', '#experts': 'dentists.html', '#booking': 'contacts.html', '#clinic': 'home.html#clinic', '#cases': 'home.html#cases', '#team-promise': 'home.html#team-promise', '#services-grid': 'services.html', '#privacy': 'https://dentix.framer.website/privacy-policy' };
    if (routes[destination]) link.setAttribute('href', routes[destination]);
  });
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');

  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    menu.hidden = isOpen;
  });

  menu.querySelectorAll('a, button').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 810) closeMenu();
  });
})();
