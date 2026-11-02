// Фильтр меню (страница menu.html)
(function () {
  var buttons = document.querySelectorAll('.filter');
  var items = document.querySelectorAll('.menu-item');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { b.classList.remove('active-filter'); });
      btn.classList.add('active-filter');
      items.forEach(function (item) {
        var show = filter === 'all' || item.getAttribute('data-category') === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });
})();

// Проверка формы (страница contacts.html)
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var nameError = document.getElementById('name-error');
    var emailError = document.getElementById('email-error');
    var ok = true;
    nameError.textContent = '';
    emailError.textContent = '';
    if (name.length < 2) {
      nameError.textContent = 'Введите имя';
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = 'Введите корректный email';
      ok = false;
    }
    if (ok) {
      window.location.href = 'thanks.html?name=' + encodeURIComponent(name);
    }
  });
})();

// Имя на странице благодарности (страница thanks.html)
(function () {
  var span = document.getElementById('thanks-name');
  if (!span) return;
  var match = /[?&]name=([^&]*)/.exec(window.location.search);
  if (match && match[1]) {
    span.textContent = decodeURIComponent(match[1].replace(/\+/g, ' '));
  }
})();
