// app.js - client-side validations + simulated backend (localStorage)
// Improved: clears success message on load and on input, ensures submit disabled initially

const disposableDomains = ["tempmail.com","10minutemail.com","mailinator.com","guerrillamail.com","trashmail.com","fakeinbox.com","maildrop.cc","temp-mail.org","yopmail.com","disposablemail.com"];

const form = document.getElementById('regForm');
const submitBtn = document.getElementById('submitBtn');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const country = document.getElementById('country');
const state = document.getElementById('state');
const city = document.getElementById('city');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');
const pwdMeter = document.getElementById('pwdStrength');
const pwdText = document.getElementById('pwdText');
const formMessages = document.getElementById('formMessages');

let submitting = false; // guard against double submits

function setError(el, msg) {
  if (!el) return;
  const errId = 'err-' + el.id;
  const errEl = document.getElementById(errId);
  if(errEl) errEl.innerText = msg || '';
  el.classList.toggle('invalid', !!msg);
}

function setFieldErrorByName(name, msg){
  const errEl = document.getElementById('err-' + name);
  if(errEl) errEl.innerText = msg || '';
  const field = document.getElementById(name);
  if(field) field.classList.toggle('invalid', !!msg);
}

function validateEmail(value) {
  if(!/^\S+@\S+\.\S+$/.test(value)) return "Invalid email format";
  const domain = value.split('@')[1]?.toLowerCase();
  if(disposableDomains.includes(domain)) return "Disposable email domains not allowed";
  return "";
}
function validatePhone(value) {
  if(!/^\+\d{6,15}$/.test(value)) return "Phone must include +countrycode and digits";
  const sel = country.value;
  if(sel) {
    const code = country.querySelector(`option[value="${sel}"]`)?.dataset?.code;
    if(code && !value.startsWith(code)) return `Phone must start with ${code}`;
  }
  return "";
}
function passwordStrength(pwd) {
  let score=0;
  if(pwd.length>=8) score++;
  if(/[A-Z]/.test(pwd)) score++;
  if(/[0-9]/.test(pwd)) score++;
  if(/[\W]/.test(pwd)) score++;
  return score;
}
function updatePwdMeter(){
  const s = passwordStrength(password.value);
  if(pwdMeter) pwdMeter.value = s;
  const labels = ["Very weak","Weak","Medium","Strong","Very strong"];
  if(pwdText) pwdText.innerText = labels[s] || '';
}

function populateStates(){
  state.innerHTML = '<option value="">-- Select State --</option>';
  city.innerHTML = '<option value="">-- Select City --</option>';
  const sel = country.value;
  if(!sel) return;
  const sdata = locationData[sel]?.states || {};
  for(const st in sdata){
    const opt = document.createElement('option'); opt.value=st; opt.innerText=st; state.appendChild(opt);
  }
  const code = locationData[sel]?.code; if(phone) phone.placeholder = `${code}xxxxxxxxxx`;
}

function populateCities(){
  city.innerHTML = '<option value="">-- Select City --</option>';
  const selCountry = country.value;
  const selState = state.value;
  if(!selCountry || !selState) return;
  const arr = locationData[selCountry]?.states[selState] || [];
  arr.forEach(c => { const o=document.createElement('option'); o.value=c; o.innerText=c; city.appendChild(o); });
}

function validateForm(){
  let ok=true;
  // clear all errors first (non-critical)
  document.querySelectorAll('small.error').forEach(s=>s.innerText='');

  if(!firstName.value || !firstName.value.trim()){ setError(firstName,"First name required"); ok=false; } else setError(firstName,"");
  if(!lastName.value || !lastName.value.trim()){ setError(lastName,"Last name required"); ok=false; } else setError(lastName,"");

  const eErr = validateEmail((email.value || '').trim());
  if(eErr) { setError(email, eErr); ok=false; } else setError(email,"");

  const pErr = validatePhone((phone.value || '').trim());
  if(pErr) { setError(phone, pErr); ok=false; } else setError(phone,"");

  if(!document.querySelector('input[name="gender"]:checked')){ setFieldErrorByName('gender','Select gender'); ok=false } else setFieldErrorByName('gender','');

  if(!country.value){ setError(country,"Country required"); ok=false } else setError(country,"");
  if(!state.value){ setError(state,"State required"); ok=false } else setError(state,"");
  if(!city.value){ setError(city,"City required"); ok=false } else setError(city,"");

  if(!password.value) { setError(password,"Password required"); ok=false } else setError(password,"");
  if(password.value !== confirmPassword.value){ setError(confirmPassword, "Passwords do not match"); ok=false } else setError(confirmPassword,"");

  if(!terms.checked){ setError(terms, "You must accept terms"); ok=false } else setError(terms,'');

  updatePwdMeter();
  submitBtn.disabled = !ok;
  return ok;
}

/* Simulated backend:
   - store users in localStorage under key "users"
   - enforce unique email (case-insensitive)
*/
function getStoredUsers(){
  try { return JSON.parse(localStorage.getItem('users') || '[]'); } catch(e){ return []; }
}
function saveStoredUser(user){
  const arr = getStoredUsers();
  arr.push(user);
  localStorage.setItem('users', JSON.stringify(arr));
}
function emailExists(email){
  const arr = getStoredUsers();
  return arr.some(u => u.email.toLowerCase() === email.toLowerCase());
}

function clearFormMessages(){
  if(formMessages) formMessages.innerText = '';
  // also remove success styling if any
  const suc = formMessages.querySelector && formMessages.querySelector('.success');
  if(suc) formMessages.innerHTML = '';
}

function showSuccess(){
  if(!formMessages) return;
  formMessages.innerHTML = '<div class="success">Registration Successful! Your profile has been submitted successfully.</div>';
}

// Submit handler
form.addEventListener('submit', function(e){
  e.preventDefault();
  if(submitting) return; // guard
  clearFormMessages();

  if(!validateForm()) {
    formMessages.innerText = 'Fix validation errors';
    return;
  }

  // simulated server-side check
  const normalizedEmail = (email.value || '').trim().toLowerCase();
  if(emailExists(normalizedEmail)){
    setError(email, 'Email already registered');
    formMessages.innerText = 'Registration failed';
    return;
  }

  submitting = true;
  try {
    // "hash" password for demonstration (DO NOT use in real production)
    const fakeHash = btoa(password.value || ''); // demonstration only
    const user = {
      id: Date.now(),
      firstName: (firstName.value || '').trim(),
      lastName: (lastName.value || '').trim(),
      email: normalizedEmail,
      phone: (phone.value || '').trim(),
      country: country.value,
      state: state.value,
      city: city.value,
      passwordHash: fakeHash,
      createdAt: new Date().toISOString()
    };
    saveStoredUser(user);

    // show success and reset form
    showSuccess();
    form.reset();
    pwdMeter.value = 0; pwdText.innerText = '';
    submitBtn.disabled = true;
  } finally {
    submitting = false;
  }
});

// Reset button behavior
document.getElementById('resetBtn').addEventListener('click', ()=>{
  form.reset();
  populateStates();
  populateCities();
  clearFormMessages();
  submitBtn.disabled = true;
});

// Clear success message as user types/changes fields
function attachClearOnInput(){
  const clearOn = Array.from(document.querySelectorAll('input, select, textarea'));
  clearOn.forEach(el => {
    el.addEventListener('input', () => {
      // remove success notice as soon as user modifies anything
      if(formMessages && formMessages.innerText && formMessages.innerText.trim().length>0) {
        clearFormMessages();
      }
      // re-validate form to update submit button state
      validateForm();
    });
    el.addEventListener('change', () => {
      if(formMessages && formMessages.innerText && formMessages.innerText.trim().length>0) {
        clearFormMessages();
      }
      validateForm();
    });
  });
}

// Dependent dropdowns & password meter hooks
country.addEventListener('change', ()=>{ populateStates(); validateForm(); });
state.addEventListener('change', ()=>{ populateCities(); validateForm(); });
password.addEventListener('input', ()=>{ updatePwdMeter(); validateForm(); });
confirmPassword.addEventListener('input', validateForm);
[firstName,lastName,email,phone,terms].forEach(el=>el.addEventListener('input', validateForm));

// On load: initialize defaults, attach input hooks, clear messages
window.addEventListener('load',()=>{
  // ensure states populated correctly (if country default selected)
  populateStates();
  populateCities();

  // ensure submit is disabled until validation passes
  submitBtn.disabled = true;

  // attach handlers to clear messages when user types
  attachClearOnInput();

  // clear any leftover messages (be safe)
  clearFormMessages();

  // initial validation call to display inline errors if desired (optional)
//  validateForm();
});
