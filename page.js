/* page.js — the only JavaScript this page needs.
   One job: the booking form is a demonstration, so submitting it says so
   instead of pretending to send anything. Validation itself is the system's
   ui.js; this file never replaces it, and with JS off the form still shows
   every field, its hints and its labels. */
(function () {
  /* The drawer script focuses its toggle when it initialises, which paints a
     focus ring on a page nobody has touched yet. Clear it only when the toggle
     is what the browser focused on its own. */
  window.addEventListener('load', function () {
    var active = document.activeElement;
    if (active && active.classList && active.classList.contains('nav-toggle')) active.blur();
  });

  var form = document.getElementById('book-form');
  if (!form) return;
  var status = form.querySelector('.form-status');

  function clearState() {
    var fields = form.querySelectorAll('.field');
    for (var i = 0; i < fields.length; i++) {
      fields[i].removeAttribute('data-state');
      var inputs = fields[i].querySelectorAll('input, select, textarea');
      for (var j = 0; j < inputs.length; j++) {
        inputs[j].removeAttribute('aria-invalid');
        delete inputs[j].dataset.touched;
      }
      var err = fields[i].querySelector('[data-error]');
      if (err) { err.textContent = ''; err.hidden = true; }
    }
  }

  form.addEventListener('submit', function (e) {
    /* ui.js validates first and prevents submit when a field is wrong.
       Nothing is sent either way: this page has no endpoint. */
    e.preventDefault();
    if (typeof form.checkValidity === 'function' && !form.checkValidity()) return;
    if (status) {
      status.dataset.tone = 'info';
      status.textContent = 'نسخة تجريبية: الطلب مظبوط شكلاً — ومفيش حاجة اتبعتت ولا حجز اتسجل.';
    }
    if (window.InstinctUI && window.InstinctUI.toast) {
      window.InstinctUI.toast('نسخة تجريبية — مفيش بيانات اتبعتت ولا حجز اتسجل.', { tone: 'info', duration: 6000 });
    }
    form.reset();
    clearState();
  });
})();
