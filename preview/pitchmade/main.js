/* Pitchmade F.A. — menu en formulieren (geen libraries) */
{
  /* WhatsApp-nummer van Pitchmade in internationaal formaat zonder +, bv. 31612345678.
     Leeg = voorbeeldversie: het bericht wordt getoond in plaats van verstuurd. */
  const WA = '';

  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Sluiten' : 'Menu';
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { btn.click(); btn.focus(); }
    });
  }

  /* drill-lijnen: lengte meten voor de teken-animatie */
  document.querySelectorAll('.drill').forEach(p => {
    if (p.getTotalLength) p.style.setProperty('--len', Math.ceil(p.getTotalLength()));
  });

  /* Formulier -> leesbaar WhatsApp-bericht */
  const labelFor = (form, el) => {
    if (el.closest('fieldset')) return el.closest('fieldset').querySelector('.legend')?.textContent.trim() || el.name;
    const l = form.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace('*', '').trim() : el.name;
  };

  document.querySelectorAll('form[data-wa]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const lines = ['*' + form.dataset.wa + '* (via de website)', ''];
      const seen = new Set();
      for (const el of form.elements) {
        if (!el.name || el.type === 'submit' || seen.has(el.name)) continue;
        let val;
        if (el.type === 'checkbox' || el.type === 'radio') {
          const group = form.querySelectorAll('[name="' + el.name + '"]');
          if (group.length === 1 && el.closest('.check')) continue; /* toestemmingsvinkjes */
          seen.add(el.name);
          val = [...group].filter(x => x.checked).map(x => x.value).join(', ');
        } else {
          val = el.value.trim();
        }
        if (val) lines.push(labelFor(form, el) + ': ' + val);
      }
      const text = lines.join('\n');
      if (WA) {
        location.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
        return;
      }
      const out = form.querySelector('.result');
      out.querySelector('pre').textContent = text;
      out.classList.add('show');
      out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  const y = document.getElementById('jaar');
  if (y) y.textContent = new Date().getFullYear();
}
