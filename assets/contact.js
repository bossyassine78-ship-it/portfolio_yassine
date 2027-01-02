(() => {
  const panel = document.getElementById('contact-panel');
  const form = panel.querySelector('form');
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[role="status"]');

  // Leave the direct email visible until a verified Web3Forms ID is configured.
  if (!form.elements.access_key.value.trim()) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled || form.elements.botcheck.checked) return;

    const payload = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.textContent = 'Sending your enquiry…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!response.ok || (await response.json()).success !== true) {
        throw new Error('Submission not confirmed');
      }
      window.location.assign('thank-you.html');
    } catch {
      status.textContent = 'We couldn’t confirm delivery. Your message is still here. Try again or use the email address above.';
      button.disabled = false;
    } finally {
      clearTimeout(timer);
    }
  });

  window.addEventListener('pageshow', () => {
    button.disabled = false;
    status.textContent = '';
  });
  panel.hidden = false;
})();
