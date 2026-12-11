// Подставляет цены и контакты из public/data/prices.json и public/data/contacts.json.
// Эти файлы можно править без пересборки сайта — изменения видны после обновления страницы.

const get = (obj, path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);

export async function loadPrices() {
  try {
    const res = await fetch('/data/prices.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const prices = await res.json();
    document.querySelectorAll('[data-price]').forEach((el) => {
      const value = get(prices, el.dataset.price);
      if (value) el.textContent = value;
    });
  } catch { /* остаются цены из HTML */ }
}

export async function loadContacts() {
  let c = {
    phoneDisplay: '+998 99 845 65 63',
    phoneTel: '+998998456563',
    whatsapp: '998998456563',
    telegram: 'Rashidbek160986mailru',
  };
  try {
    const res = await fetch('/data/contacts.json', { cache: 'no-cache' });
    if (res.ok) c = { ...c, ...(await res.json()) };
  } catch { /* используем значения по умолчанию */ }

  const wa = `https://wa.me/${c.whatsapp}`;
  document.querySelectorAll('[data-contact="tel"]').forEach((a) => (a.href = `tel:${c.phoneTel}`));
  document.querySelectorAll('[data-contact="wa"]').forEach((a) => (a.href = wa));
  document.querySelectorAll('[data-contact="tg"]').forEach((a) => (a.href = `https://t.me/${c.telegram}`));
  document.querySelectorAll('[data-contact-text="phone"]').forEach((s) => (s.textContent = c.phoneDisplay));
  // Кнопки туров: WhatsApp с готовым текстом сообщения
  document.querySelectorAll('[data-wa-text]').forEach((a) => {
    a.href = `${wa}?text=${encodeURIComponent(a.dataset.waText)}`;
  });
}
