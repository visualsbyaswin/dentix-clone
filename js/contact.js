(() => {
  const form = document.querySelector('[data-contact-form]');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const body = ['Name', 'Email', 'Phone', 'Date', 'Time', 'Service', 'Comment'].map((label) => `${label}: ${values.get(label.toLowerCase()) || ''}`).join('\n');
    const link = document.createElement('a');
    link.href = `mailto:hello@dentix.com?subject=${encodeURIComponent('Consultation request')}&body=${encodeURIComponent(body)}`;
    link.click();
    form.querySelector('.form-status').textContent = 'Your email app will open with your request ready to send.';
  });
})();
