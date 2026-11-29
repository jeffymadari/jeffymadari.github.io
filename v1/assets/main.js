// Case-study filter, profile flip and footer year. No dependencies.
(function () {
  var buttons = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.card');
  var empty = document.querySelector('.cases-empty');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tag = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var shown = 0;
      cards.forEach(function (c) {
        var tags = (c.getAttribute('data-tags') || '').split(' ');
        var match = tag === 'all' || tags.indexOf(tag) !== -1;
        c.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });

  var profile = document.getElementById('profile');
  var flip = document.querySelector('.flip');
  if (profile && flip) {
    var front = profile.querySelector('.profile-front');
    var back = profile.querySelector('.profile-back');
    flip.addEventListener('click', function () {
      var on = !profile.classList.contains('is-flipped');
      profile.classList.toggle('is-flipped', on);
      flip.setAttribute('aria-pressed', String(on));
      flip.textContent = on ? 'Back to profile' : 'Show more about me';
      back.setAttribute('aria-hidden', String(!on));
      front.setAttribute('aria-hidden', String(on));
    });
  }

  // Respect reduced motion: strip the diagram animations so each sketch shows its final, static state.
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.mini animate, .mini animateMotion').forEach(function (a) { a.remove(); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
