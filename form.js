// Feature 2: client-side form validation
(function () {
  var form = document.getElementById('order-form');
  if (!form) return;

  var success = document.getElementById('form-success');

  var rules = {
    name: function (value) {
      if (value.trim().length < 2) return 'Please enter your full name.';
      return '';
    },
    email: function (value) {
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(value.trim())) return 'Please enter a valid email address, e.g. name@example.com.';
      return '';
    },
    topic: function (value) {
      if (!value) return 'Please choose what your order or message is about.';
      return '';
    },
    message: function (value) {
      if (value.trim().length < 10) return 'Please give us at least 10 characters of detail.';
      return '';
    }
  };

  function validateField(field) {
    var error = document.getElementById(field.name + '-error');
    var message = rules[field.name](field.value);
    error.textContent = message;
    field.classList.toggle('invalid', message !== '');
    field.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');
    return message === '';
  }

  // Validate each field when the user leaves it, and re-check while fixing errors
  Object.keys(rules).forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener('blur', function () { validateField(field); });
    field.addEventListener('input', function () {
      if (field.classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    success.hidden = true;

    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!validateField(field) && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    success.hidden = false;
    form.reset();
  });
})();
