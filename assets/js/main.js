/* Almighty Po's Toybox — small helpers: category filter, footer year, floating comments jump,
   "tip jar coming soon" note. */
(function () {
  'use strict';

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ---------- tip jar: no Ko-fi account yet, so say so nicely ---------- */
  (function () {
    var triggers = document.querySelectorAll('[data-tip]');
    if (!triggers.length) { return; }

    var skunkSrc = '';
    var firstImg = document.querySelector('[data-tip] img');
    if (firstImg) { skunkSrc = firstImg.getAttribute('src'); }

    var modal = null;
    var lastFocus = null;

    function build() {
      var wrap = document.createElement('div');
      wrap.className = 'tip-modal';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.setAttribute('aria-labelledby', 'tip-modal-title');
      wrap.hidden = true;
      wrap.innerHTML =
        '<div class="tip-modal__backdrop" data-tip-close></div>' +
        '<div class="tip-modal__card">' +
          (skunkSrc ? '<img class="tip-modal__skunk" src="' + skunkSrc + '" alt="A Sylvanian baby skunk in a blue romper" width="88" height="88">' : '') +
          '<h2 class="tip-modal__title" id="tip-modal-title">Tip jar coming soon!</h2>' +
          '<p class="tip-modal__text">I have not set up the Ko-fi account yet — thank you for visiting. ' +
            'Say hi on <a href="https://www.instagram.com/almighty.po/" target="_blank" rel="noopener">Instagram</a> or ' +
            '<a href="https://www.youtube.com/channel/UCO75kiSvI2BGd47Szqoevzg" target="_blank" rel="noopener">YouTube</a> in the meantime!</p>' +
          '<button class="tip-modal__close" type="button" data-tip-close>Close</button>' +
        '</div>';
      document.body.appendChild(wrap);

      wrap.addEventListener('click', function (event) {
        if (event.target.hasAttribute('data-tip-close')) { close(); }
      });
      return wrap;
    }

    function open() {
      if (!modal) { modal = build(); }
      lastFocus = document.activeElement;
      modal.hidden = false;
      var closeBtn = modal.querySelector('.tip-modal__close');
      if (closeBtn) { closeBtn.focus(); }
      document.body.style.overflow = 'hidden';
    }

    function close() {
      if (!modal || modal.hidden) { return; }
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
    }

    Array.prototype.forEach.call(triggers, function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        open();
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { close(); }
    });
  })();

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
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[data-nav-filter]'));
  var currentFilter = 'all';

  var EMPTY_COPY = {
    all: 'Nothing here yet — the first card lands soon.',
    teletubbies: 'No Teletubbies posts under this filter yet — hard to believe, given the shelf.',
    'space-molly': 'No Space Molly posts yet. They are coming — the shelf is full, the writing is slow.',
    sylvanian: 'Sylvanian shelves are still being dusted. First tour coming soon.',
    'korea-limited': 'Korea-only releases are being photographed. Coming soon.',
    haul: 'No hauls yet. The next one is already in a paper bag somewhere.',
    'seoul-shops': 'More shop visits are on the way. Next time I will actually buy something.'
  };

  function setNavCurrent(filter) {
    navLinks.forEach(function (link) {
      if (link.getAttribute('data-nav-filter') === filter) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function apply(filter) {
    currentFilter = filter;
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

    setNavCurrent(filter);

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

  function filterFromLocation() {
    var query = '';
    if (window.URLSearchParams) {
      var params = new URLSearchParams(location.search);
      query = params.get('tag') || params.get('filter') || '';
    }
    if (query && EMPTY_COPY[query] !== undefined) { return query; }
    var hash = (location.hash || '').replace('#', '');
    if (hash && hash !== 'gallery' && EMPTY_COPY[hash] !== undefined) { return hash; }
    return 'all';
  }

  function scrollToGallery() {
    var target = document.getElementById('gallery');
    if (!target) { return; }
    try {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    } catch (err) {
      target.scrollIntoView(true);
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

  navLinks.forEach(function (link) {
    if (link.getAttribute('data-nav-filter') !== 'all') { return; }
    link.addEventListener('click', function (event) {
      /* "All posts" while a ?tag= filter is open: #gallery is already in the URL, so no hashchange fires.
         Reset the grid here instead of leaving the filtered cards up. */
      if (/[?&](tag|filter)=/.test(location.search) || currentFilter !== 'all') {
        event.preventDefault();
        if (history.replaceState) { history.replaceState(null, '', location.pathname + '#gallery'); }
        apply('all');
        scrollToGallery();
      }
    });
  });

  /* nav links (Teletubbies / Sylvanian) open the home page as ?tag=... — support browser back/forward too */
  window.addEventListener('hashchange', function () {
    var hash = (location.hash || '').replace('#', '');
    if (hash && EMPTY_COPY[hash] !== undefined) {
      apply(hash);
      return;
    }
    if (hash === 'gallery' || hash === '' || hash === 'main') {
      /* "All posts" clicked while a ?tag= filter was open: show every card again */
      if (history.replaceState && /[?&](tag|filter)=/.test(location.search)) {
        history.replaceState(null, '', location.pathname + location.hash);
      }
      apply('all');
    }
  });

  var initial = filterFromLocation();
  apply(initial);
  if (initial !== 'all' && (location.hash || '') !== '#gallery') {
    /* opened as ?tag=teletubbies without #gallery: bring the filtered grid into view */
    window.requestAnimationFrame(scrollToGallery);
  }
})();
