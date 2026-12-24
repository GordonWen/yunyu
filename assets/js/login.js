(function () {
  var Y = window.Yunyu;

  function sanitizeNext(raw) {
    if (!raw) return null;
    var value = String(raw);
    if (!/^(index|blog|article|drive)\.html(\?slug=[a-z0-9-]+)?$/.test(value)) return null;
    return value;
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var next = sanitizeNext(params.get('next'));

    if (Y.auth.isLoggedIn()) {
      window.location.replace(next || 'index.html');
      return;
    }

    var form = document.getElementById('loginForm');
    var emailInput = document.getElementById('email');
    var passwordInput = document.getElementById('password');
    var emailError = document.getElementById('emailError');
    var passwordError = document.getElementById('passwordError');
    var formError = document.getElementById('formError');
    var togglePasswordBtn = document.getElementById('togglePassword');
    var submitBtn = document.getElementById('loginSubmit');
    var card = document.getElementById('authCard');

    function setError(input, errorNode, message) {
      var field = input.closest('.field');
      if (field) field.classList.toggle('has-error', !!message);
      errorNode.textContent = message || '';
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function clearFormError() {
      formError.hidden = true;
      formError.textContent = '';
    }

    function validateEmail() {
      var value = emailInput.value.trim();
      if (!value) return '请输入邮箱地址';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return '邮箱格式不正确，请检查后重试';
      return '';
    }

    function validatePassword() {
      var value = passwordInput.value;
      if (!value) return '请输入密码';
      if (value.length < 6) return '密码至少需要 6 位';
      return '';
    }

    emailInput.addEventListener('input', function () {
      if (emailInput.getAttribute('aria-invalid') === 'true') setError(emailInput, emailError, '');
      clearFormError();
    });

    passwordInput.addEventListener('input', function () {
      if (passwordInput.getAttribute('aria-invalid') === 'true') setError(passwordInput, passwordError, '');
      clearFormError();
    });

    togglePasswordBtn.addEventListener('click', function () {
      var showing = passwordInput.type === 'text';
      passwordInput.type = showing ? 'password' : 'text';
      togglePasswordBtn.textContent = showing ? '显示' : '隐藏';
      togglePasswordBtn.setAttribute('aria-label', showing ? '显示密码' : '隐藏密码');
      togglePasswordBtn.setAttribute('aria-pressed', showing ? 'false' : 'true');
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearFormError();
      var emailMessage = validateEmail();
      var passwordMessage = validatePassword();
      setError(emailInput, emailError, emailMessage);
      setError(passwordInput, passwordError, passwordMessage);
      if (emailMessage) {
        emailInput.focus();
        return;
      }
      if (passwordMessage) {
        passwordInput.focus();
        return;
      }

      var session = Y.auth.login(emailInput.value, passwordInput.value);
      if (!session) {
        formError.textContent = '邮箱或密码不正确，请检查后重试。';
        formError.hidden = false;
        card.classList.remove('is-shaking');
        void card.offsetWidth;
        card.classList.add('is-shaking');
        passwordInput.setAttribute('aria-invalid', 'true');
        passwordInput.focus();
        passwordInput.select();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '正在进入…';
      window.location.replace(next || 'drive.html');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
