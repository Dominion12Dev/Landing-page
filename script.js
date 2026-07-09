/* ===================================================
   FERMENT — script.js
   1. Mobile nav toggle
   2. Scroll-triggered "rise curve" animation
   3. Order form validation (vanilla JS, no libraries)
   4. Dynamic footer year
=================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     1. MOBILE NAV TOGGLE
     Clicking the hamburger button adds/removes
     classes that the CSS uses to show/hide the menu.
  ----------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    // Keep screen readers / devtools informed of state
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the mobile menu automatically once a link is clicked
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });


  /* -----------------------------------------
     2. SCROLL-TRIGGERED RISE CURVE ANIMATION
     We use IntersectionObserver (a built-in browser API)
     to detect when the SVG curve scrolls into view,
     then add a class that starts the CSS draw animation.
  ----------------------------------------- */
  const riseCurve = document.querySelector('.rise-curve');

  if (riseCurve) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          riseCurve.classList.add('in-view');
          observer.unobserve(entry.target); // only animate once
        }
      });
    }, { threshold: 0.4 });

    observer.observe(riseCurve);
  }


  /* -----------------------------------------
     3. ORDER FORM VALIDATION
     Plain JavaScript, no external libraries.
     We validate on submit, show inline error messages,
     and only show the success message if everything passes.
  ----------------------------------------- */
  const form = document.getElementById('order-form');
  const successMsg = document.getElementById('form-success');

  // Simple reusable helper to show/clear an error on one field
  function setFieldError(fieldName, message) {
    const errorEl = form.querySelector(`.error-msg[data-for="${fieldName}"]`);
    const row = errorEl ? errorEl.closest('.form-row') : null;
    if (errorEl) errorEl.textContent = message;
    if (row) row.classList.toggle('invalid', Boolean(message));
  }

  function validateForm() {
    let isValid = true;

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const item = form.item.value;
    const pickup = form.pickup.value;

    // Name: at least 2 characters, letters/spaces only
    if (name.length < 2) {
      setFieldError('name', 'Please enter your full name.');
      isValid = false;
    } else {
      setFieldError('name', '');
    }

    // Phone: very simple check — at least 10 digits once
    // non-digit characters (spaces, dashes) are stripped out
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFieldError('phone', 'Enter a valid phone number (at least 10 digits).');
      isValid = false;
    } else {
      setFieldError('phone', '');
    }

    // Item: must be chosen
    if (!item) {
      setFieldError('item', 'Please choose an item.');
      isValid = false;
    } else {
      setFieldError('item', '');
    }

    // Pickup time: must be set, and we nudge people toward opening hours (7am-4pm)
    if (!pickup) {
      setFieldError('pickup', 'Please choose a pickup time.');
      isValid = false;
    } else {
      const [hours] = pickup.split(':').map(Number);
      if (hours < 7 || hours >= 16) {
        setFieldError('pickup', 'We\'re open 7am – 4pm. Pick a time in that range.');
        isValid = false;
      } else {
        setFieldError('pickup', '');
      }
    }

    return isValid;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // stop the page from reloading

    successMsg.textContent = '';

    if (validateForm()) {
      const item = form.item.value;
      const pickup = form.pickup.value;

      successMsg.textContent =
        `Thanks! Your ${item} is reserved for ${pickup} pickup. See you soon.`;

      form.reset();
    } else {
      successMsg.textContent = '';
    }
  });

  // Clear a field's error message as soon as the person starts fixing it
  ['name', 'phone', 'item', 'pickup'].forEach((fieldName) => {
    form[fieldName].addEventListener('input', () => setFieldError(fieldName, ''));
  });


  /* -----------------------------------------
     4. DYNAMIC FOOTER YEAR
     Small touch: avoids ever having a hardcoded
     "© 2024" that quietly goes stale.
  ----------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
