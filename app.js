(() => {
  const phone = '917778082193'; // WhatsApp format: country code + number, digits only
  const makeWhatsAppUrl = message => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-wa]').forEach(link => {
    link.href = makeWhatsAppUrl(link.dataset.wa || 'Hello Dream Miles! I would like help planning a trip.');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  document.querySelectorAll('[data-destination]').forEach(card => {
    card.addEventListener('click', event => {
      event.preventDefault();
      const destination = card.dataset.destination || 'a holiday';
      const message = `Hello Dream Miles! I am interested in ${destination}. Please share details and a personalised quotation.\n\nThank you.`;
      window.location.assign(makeWhatsAppUrl(message));
    });
  });

  const form = document.getElementById('enquiryForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hello Dream Miles! I would like to plan a trip.',
      `Name: ${data.get('name') || 'Not provided'}`,
      `Mobile: ${data.get('mobile') || 'Not provided'}`,
      `Destination: ${data.get('destination') || 'Not decided'}`,
      `Travel date: ${data.get('date') || 'Flexible'}`,
      `Travellers: ${data.get('travellers') || 'Not specified'}`,
      `Additional details: ${data.get('notes') || 'None'}`
    ].join('\n');
    // Same-tab navigation is intentional: it avoids iOS popup blocking.
    window.location.assign(makeWhatsAppUrl(message));
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.topbar nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
})();
