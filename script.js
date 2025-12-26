// Registration form validation (Vanilla JS)
const form = document.getElementById('registrationForm');
const nameEl = document.getElementById('name');
const emailEl = document.getElementById('email');
const passwordEl = document.getElementById('password');
const confirmEl = document.getElementById('confirm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

// Simple email regex (good for typical validation)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(el, message){
  const errorEl = document.getElementById(el.id + 'Error');
  errorEl.textContent = message || '';
  if (message) {
    el.classList.add('input-error');
    // small shake to draw attention
    el.classList.remove('input-shake');
    void el.offsetWidth; // force reflow
    el.classList.add('input-shake');
    el.setAttribute('aria-invalid','true');
  } else {
    el.classList.remove('input-error');
    el.classList.add('input-success');
    el.removeAttribute('aria-invalid');
  }
}

function validateName(){
  const v = nameEl.value.trim();
  if (!v) {
    setError(nameEl, 'Name is required');
    return false;
  }
  setError(nameEl, '');
  return true;
}

function validateEmail(){
  const v = emailEl.value.trim();
  if (!v) {
    setError(emailEl, 'Email is required');
    return false;
  }
  if (!emailRegex.test(v)){
    setError(emailEl, 'Please enter a valid email');
    return false;
  }
  setError(emailEl, '');
  return true;
}

function validatePassword(){
  const v = passwordEl.value;
  if (!v) {
    setError(passwordEl, 'Password is required');
    return false;
  }
  if (v.length < 6){
    setError(passwordEl, 'Password must be at least 6 characters');
    return false;
  }
  setError(passwordEl, '');
  return true;
}

function validateConfirm(){
  const v = confirmEl.value;
  if (!v) {
    setError(confirmEl, 'Please confirm your password');
    return false;
  }
  if (v !== passwordEl.value){
    setError(confirmEl, "Passwords don't match");
    return false;
  }
  setError(confirmEl, '');
  return true;
}

function validateAll(){
  const a = validateName();
  const b = validateEmail();
  const c = validatePassword();
  const d = validateConfirm();
  const ok = a && b && c && d;
  submitBtn.disabled = !ok;
  return ok;
}

// real-time validation
[nameEl,emailEl,passwordEl,confirmEl].forEach(el=>{
  el.addEventListener('input', ()=>{
    // remove form message while typing
    formMessage.textContent = '';
    formMessage.className = 'form-message';
    if (el === nameEl) validateName();
    if (el === emailEl) validateEmail();
    if (el === passwordEl) validatePassword();
    if (el === confirmEl) validateConfirm();
    // re-run match check whenever password/confirm changes
    if (el === passwordEl || el === confirmEl) validateConfirm();
    validateAll();
  });

  el.addEventListener('blur', ()=>{
    // tidy up visuals on blur
    validateAll();
  });
});

form.addEventListener('submit', e=>{
  e.preventDefault();
  const ok = validateAll();
  if (!ok){
    formMessage.textContent = 'Please fix the errors above.';
    formMessage.classList.add('error');
    return;
  }

  // Emulate successful submit (no backend). Show success message and reset.
  formMessage.textContent = 'Registration successful! 🎉';
  formMessage.classList.remove('error');
  formMessage.classList.add('success');

  // small success visual: clear inputs and reset states
  setTimeout(()=>{
    form.reset();
    [nameEl,emailEl,passwordEl,confirmEl].forEach(el=>{
      el.classList.remove('input-success');
      const errorEl = document.getElementById(el.id + 'Error');
      if (errorEl) errorEl.textContent = '';
    });
    submitBtn.disabled = true;
  }, 800);
});

// initialize submit disabled until valid
submitBtn.disabled = true;