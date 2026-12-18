// Feature 3: content filtering on the menu page
(function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('#menu-list .menu-item');
  var status = document.getElementById('filter-status');
  if (!buttons.length || !items.length) return;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      var shown = 0;

      buttons.forEach(function (b) {
        var active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      items.forEach(function (item) {
        var match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.hidden = !match;
        if (match) shown++;
      });

      status.textContent = 'Showing ' + shown + ' item' + (shown === 1 ? '' : 's') + '.';
    });
  });
})();
