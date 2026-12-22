// Contact form uses Formspree's JSON response to keep visitors on the page.
const contactRecipient = 'abhinayakuchi@gmail.com';
document.addEventListener('input', event => {
  if (event.target.closest('#contact form') && event.target.setCustomValidity) {
    event.target.setCustomValidity('');
  }
});

document.addEventListener('submit', async event => {
  const form = event.target;
  if (!form.matches('#contact form')) return;
  event.preventDefault();
  if (form.dataset.sending === 'true') return;
  const status = form.querySelector('[role=status]');
  const data = new FormData(form);
  const show = (message, state) => {
    status.textContent = message;
    status.dataset.state = state;
  };
  for (const key of ['name', 'subject', 'message', 'email']) {
    const value = String(data.get(key) || '').trim();
    if (!value) {
      const field = form.elements.namedItem(key);
      field.setCustomValidity('Please enter a value.');
      field.reportValidity();
      return;
    }
    data.set(key, value);
  }
  if (event.submitter?.value === 'email') {
    const body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email');
    show('Send the draft in your email app, or email ' + contactRecipient + ' directly.', 'info');
    location.href = 'mailto:' + contactRecipient + '?subject=' + encodeURIComponent(data.get('subject')) + '&body=' + encodeURIComponent(body);
    return;
  }
  if (location.protocol === 'file:') {
    show('Open the portfolio with Live Server or use the email app button.', 'error');
    return;
  }
  const controls = Array.from(form.querySelectorAll('input, textarea, button'));
  const previouslyDisabled = controls.map(control => control.disabled);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  form.dataset.sending = 'true';
  controls.forEach(control => { control.disabled = true; });
  form.setAttribute('aria-busy', 'true');
  show('Sending your message…', 'info');
  try {
    const response = await fetch(form.action, {
      method: 'POST', body: data, headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    const result = await response.json().catch(() => null);
    if (response.ok && result && result.ok === true) {
      form.reset();
      show('Thank you! Your message was submitted successfully.', 'success');
    } else if (response.status === 429) {
      show('Too many messages right now. Please try later or use the email app.', 'error');
    } else {
      const detail = Array.isArray(result?.errors) ? result.errors.map(item => item.message).filter(Boolean).join(' ') : '';
      show((detail || 'Could not confirm your submission.') + ' Please try again or use the email app.', 'error');
    }
  } catch (error) {
    show('Could not confirm your submission. Check your connection, or use the email app.', 'error');
  } finally {
    clearTimeout(timeout);
    controls.forEach((control, i) => { control.disabled = previouslyDisabled[i]; });
    form.removeAttribute('aria-busy');
    delete form.dataset.sending;
  }
});
