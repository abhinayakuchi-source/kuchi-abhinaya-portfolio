// Submit in this tab so the visitor sees FormSubmit's response.
document.addEventListener('input', event => {
  if (event.target.closest('#contact form')) event.target.setCustomValidity('');
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (!form.matches('#contact form')) return;
  const status = form.querySelector('[role=status]');
  const data = new FormData(form);
  for (const key of ['name', 'subject', 'message']) {
    if (!data.get(key).trim()) {
      event.preventDefault();
      const field = form.elements.namedItem(key);
      field.setCustomValidity('Please enter more than spaces.');
      field.reportValidity();
      return;
    }
  }
  const subject = data.get('subject').trim();
  if (event.submitter?.value === 'email') {
    event.preventDefault();
    const body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email');
    const recipient = form.action.split('/').pop();
    status.textContent = 'Send the draft in your email app. If it did not open, email ' + recipient + ' directly.';
    location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    return;
  }
  if (location.protocol === 'file:') {
    event.preventDefault();
    status.textContent = 'Open the portfolio with Live Server or use the email app button.';
    return;
  }
  form.elements.namedItem('_subject').value = 'Portfolio enquiry — ' + subject;
});
