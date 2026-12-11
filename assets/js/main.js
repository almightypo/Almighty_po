/* Almighty Po's Toybox — small helpers: category filter, footer year, back-to-top. */
(function () {
  'use strict';

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ---------- category filter ---------- */
  var chipBar = document.getElementById('filters');
  var grid = document.getElementById('galleryGrid');
  if (!chipBar || !grid) { return; }

  var chips = Array.prototype.slice.call(chipBar.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var empty = document.getElementById('galleryEmpty');

  var EMPTY_COPY = {
    all: 'Nothing here yet — the first card lands soon.',
    teletubbies: 'No Teletubbies posts under this filter yet — hard to believe, given the shelf.',
    'space-molly': 'No Space Molly posts yet. They are coming — the shelf is full, the writing is slow.',
    sylvanian: 'Sylvanian shelves are still being dusted. First tour coming soon.',
    chiikawa: 'Chiikawa is on the desk, not yet on the page. Coming soon.',
    'korea-limited': 'Korea-only releases are being photographed. Coming soon.',
    haul: 'No hauls yet. The next one is already in a paper bag somewhere.',
    'seoul-shops': 'More shop visits are on the way. Next time I will actually buy something.'
  };

  function apply(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      /* a card may sit in more than one collection: data-category="teletubbies haul" */
      var cats = ' ' + (card.getAttribute('data-category') || '') + ' ';
      var match = filter === 'all' || cats.indexOf(' ' + filter + ' ') !== -1;
      card.hidden = !match;
      if (match) { shown += 1; }
    });

    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === filter ? 'true' : 'false');
    });

    if (empty) {
      empty.classList.toggle('is-visible', shown === 0);
      var strong = empty.querySelector('strong');
      var body = empty.lastChild;
      if (shown === 0) {
        if (strong) { strong.textContent = 'This shelf is still empty.'; }
        if (body && body.nodeType === 3) {
          body.textContent = '\n      ' + (EMPTY_COPY[filter] || EMPTY_COPY.all) + '\n    ';
        }
      }
    }
  }

  chipBar.addEventListener('click', function (event) {
    var chip = event.target.closest('.chip');
    if (!chip) { return; }
    var filter = chip.getAttribute('data-filter') || 'all';
    apply(filter);
    if (history.replaceState) {
      history.replaceState(null, '', filter === 'all' ? location.pathname : '#' + filter);
    }
  });

  var initial = (location.hash || '').replace('#', '');
  if (initial && initial !== 'gallery' && EMPTY_COPY[initial] !== undefined) {
    apply(initial);
  } else {
    apply('all');
  }
})();
