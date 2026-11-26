const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open');
});

document.querySelectorAll('#site-nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  document.documentElement.classList.add('reveal-enabled');
}

document.querySelector('#year').textContent = new Date().getFullYear();

// Static-friendly enquiry: set this to the clinic inbox before publishing.
const clinicEmail = 'sayanmondal2098@gmail.com';
const enquiryForm = document.querySelector('#enquiry-form');
const formStatus = document.querySelector('.form-status');
enquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(enquiryForm);
  const subject = encodeURIComponent(`PhD Care Clinic enquiry — ${data.get('topic')}`);
  const body = encodeURIComponent(`Hello PhD Care Clinic,\n\nMy name: ${data.get('name')}\nMy email: ${data.get('email')}\nAcademic stage: ${data.get('stage')}\nBroad research area: ${data.get('area')}\nSupport requested: ${data.get('topic')}\nTime zone: ${data.get('timezone') || 'Not provided'}\n\nMy question:\n${data.get('message')}\n\nThank you.`);
  formStatus.textContent = 'Your email app should open with a draft. Please review and send it there.';
  window.location.href = `mailto:${clinicEmail}?subject=${subject}&body=${body}`;
});
