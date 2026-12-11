/* Almighty Po's Toybox — small helpers: category filter, footer year, floating comments jump. */
(function () {
  'use strict';

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ---------- floating "♥ · Comments" jump (post pages only) ---------- */
  /* Post pages carry a Giscus block in <section class="comments">. Home and 404 do not,
     so the button is never built there. */
  var commentSection = document.querySelector('section.comments');
  if (commentSection) {
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    var jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'comments-jump';
    jump.setAttribute('aria-label', 'Jump to comments and reactions');
    jump.innerHTML = '<span class="comments-jump__heart" aria-hidden="true">&#9829;</span>' +
                     '<span class="comments-jump__dot" aria-hidden="true">&middot;</span>' +
                     '<span class="comments-jump__text">Comments</span>';
    document.body.appendChild(jump);

    function setJumpHidden(hidden) {
      jump.classList.toggle('is-hidden', hidden);
    }

    jump.addEventListener('click', function () {
      commentSection.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      /* hand keyboard and screen-reader users the destination, not just the viewport */
      var heading = commentSection.querySelector('h2');
      if (heading) {
        if (!heading.hasAttribute('tabindex')) { heading.setAttribute('tabindex', '-1'); }
        heading.focus({ preventScroll: true });
      }
    });

    if ('IntersectionObserver' in window) {
      var jumpObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          /* hide once the comments box actually enters the viewport, show again on the way up */
          setJumpHidden(entry.isIntersecting);
        });
      });
      jumpObserver.observe(commentSection);
    } else {
      /* old browsers: same idea, cheap scroll check */
      var jumpTicking = false;
      var syncJump = function () {
        var box = commentSection.getBoundingClientRect();
        setJumpHidden(box.top < window.innerHeight && box.bottom > 0);
        jumpTicking = false;
      };
      window.addEventListener('scroll', function () {
        if (jumpTicking) { return; }
        jumpTicking = true;
        window.requestAnimationFrame(syncJump);
      }, { passive: true });
      syncJump();
    }
  }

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
