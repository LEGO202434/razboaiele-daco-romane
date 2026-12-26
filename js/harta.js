// Harta: apesi pe un loc si apar informatii despre el. Textele sunt in atributele data-... din HTML.

const locuri = document.querySelectorAll('.loc');

function alegeLocul(loc) {
  for (const l of locuri) {
    l.setAttribute('aria-pressed', l === loc);
  }
  document.querySelector('.harta-nume').textContent = loc.dataset.nume;
  document.querySelector('.harta-text').textContent = loc.dataset.text;

  const link = document.querySelector('.harta-link');
  link.hidden = !loc.dataset.link;
  link.href = loc.dataset.link || '#';
}

for (const loc of locuri) {
  loc.addEventListener('click', function () {
    alegeLocul(loc);
  });
  // locurile sunt desenate in SVG, deci Enter trebuie tratat separat
  loc.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') alegeLocul(loc);
  });
}
alegeLocul(locuri[0]);
