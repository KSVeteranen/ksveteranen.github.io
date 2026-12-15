(async () => {
  const counter = document.getElementById('visit-count');
  const sessionKey = 'ksveteranen.visit-counted';
  const base = 'https://abacus.jasoncameron.dev';
  const key = 'ksveteranen.github.io/bezoeken';
  let countVisit = false;

  try {
    countVisit = !sessionStorage.getItem(sessionKey);
    if (countVisit) sessionStorage.setItem(sessionKey, '1');
  } catch {
    countVisit = false;
  }

  if (!countVisit && !counter) return;
  try {
    const action = countVisit ? 'hit' : 'get';
    const response = await fetch(`${base}/${action}/${key}`, {
      cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer', keepalive:countVisit
    });
    if (!response.ok) throw new Error('Teller tijdelijk onbereikbaar');
    const {value} = await response.json();
    if (!Number.isSafeInteger(value) || value < 0) return;
    if (counter) {
      counter.textContent = new Intl.NumberFormat('nl-BE').format(value);
      counter.hidden = false;
    }
  } catch {
    if (countVisit) {
      try { sessionStorage.removeItem(sessionKey); } catch {}
    }
  }
})();
