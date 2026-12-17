(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav?.classList.toggle('open', !expanded);
  });

  const groups = document.querySelectorAll('.nav-group');
  const setGroup = (group, open) => {
    group.classList.toggle('open', open);
    group.querySelector('.nav-group-toggle').setAttribute('aria-expanded', String(open));
  };
  groups.forEach((group) => {
    const toggle = group.querySelector('.nav-group-toggle');
    toggle.addEventListener('click', () => setGroup(group, !group.classList.contains('open')));
    group.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !group.classList.contains('open')) return;
      setGroup(group, false);
      toggle.focus();
    });
    group.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !group.contains(event.relatedTarget)) setGroup(group, false);
    });
  });
  document.addEventListener('click', (event) => {
    groups.forEach((group) => { if (!group.contains(event.target)) setGroup(group, false); });
  });

  const filters = document.querySelectorAll('[data-filter]');
  const publications = document.querySelectorAll('.pub-item');
  filters.forEach((button) => button.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    publications.forEach((item) => {
      item.hidden = !(filter === 'all' || item.dataset.type === filter);
    });
    document.querySelectorAll('.year-group').forEach((year) => {
      year.hidden = !Array.from(year.querySelectorAll('.pub-item')).some((item) => !item.hidden);
    });
  }));
})();
