// Mobile menu
(function () {
  var btn = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  });
})();

// Contact form: pre-select the service from the link, then send to Formspree
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var params = new URLSearchParams(window.location.search);
  var wanted = params.get('service');
  var select = document.getElementById('service');
  if (wanted && select) {
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].dataset.key === wanted) { select.selectedIndex = i; break; }
    }
  }

  var status = document.getElementById('form-status');
  var submit = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    status.classList.remove('error');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    submit.disabled = true;
    submit.textContent = 'Sending…';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (res.ok) {
        form.hidden = true;
        document.getElementById('sent').hidden = false;
        document.getElementById('sent').focus();
      } else {
        return res.json().then(function (data) {
          var msg = (data && data.errors && data.errors.map(function (x) { return x.message; }).join(' ')) || '';
          throw new Error(msg);
        });
      }
    }).catch(function (err) {
      status.classList.add('error');
      status.textContent = 'Your message wasn\u2019t sent. ' + (err.message ? err.message + ' ' : '') + 'Check your connection and send it again.';
      submit.disabled = false;
      submit.textContent = 'Send message';
    });
  });
})();
