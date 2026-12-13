const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Illustrative commission estimator — not a live quote or published rate.
const revenueInput = document.getElementById('revenue');
const rateInput = document.getElementById('rate');
const rateValue = document.getElementById('rate-value');
const commissionValue = document.getElementById('commission-value');
const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});

function updateEstimate() {
  const revenue = Math.max(0, Number(revenueInput.value) || 0);
  const rate = Number(rateInput.value);
  rateValue.textContent = `${rate}%`;
  commissionValue.textContent = inr.format(revenue * rate / 100);
}
revenueInput.addEventListener('input', updateEstimate);
rateInput.addEventListener('input', updateEstimate);
updateEstimate();

// Demo-only enquiry form. Connect this handler to a backend/CRM before launch.
const leadForm = document.getElementById('lead-form');
const formStatus = document.getElementById('form-status');
leadForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!leadForm.reportValidity()) return;
  const formData = new FormData(leadForm);
  const firstName = String(formData.get('name')).trim().split(/\s+/)[0];
  formStatus.textContent = `Thanks, ${firstName}! Your demo enquiry has been captured on this page. No data was sent.`;
  leadForm.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
