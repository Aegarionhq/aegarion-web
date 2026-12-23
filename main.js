(() => {
const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Before / after slider
const ba = $('ba');
if (ba) {
  const slide = $('slide');
  const set = v => ba.style.setProperty('--p', v + '%');
  let touched = false;
  slide.addEventListener('input', () => { touched = true; set(slide.value); });
  set(slide.value);
  if (!calm) {
    const start = performance.now(), from = 92, to = 46;
    const step = now => {
      if (touched) return;
      const t = Math.min(1, Math.max(0, (now - start - 500) / 1400));
      const v = from + (to - from) * (1 - Math.pow(1 - t, 3));
      set(v); slide.value = v;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}

// Scripted chatbot example
const asks = $('asks');
if (asks) {
  const replies = [
    ["We're open 7 am to 6 pm, Tuesday to Sunday, and closed on Mondays."],
    ["All our bread is baked in a kitchen that also handles nuts, so we can't call any of it nut-free. Please ask the staff before ordering if you have an allergy."],
    ["I can't decide refunds, so I'll pass this to a person. What's the best email to reach you at?", 'The bakery gets a notification with this conversation.']
  ];
  const log = $('log');
  const say = (text, cls) => {
    const p = document.createElement('p');
    p.textContent = text;
    if (cls) p.className = cls;
    log.append(p);
    log.scrollTop = log.scrollHeight;
  };
  [...asks.children].forEach((b, i) => b.addEventListener('click', () => {
    say(b.textContent, 'me');
    say(replies[i][0]);
    if (replies[i][1]) say(replies[i][1], 'sys');
  }));
}

// Contact form: writes the message in the visitor's own email app
const form = $('form');
if (form) {
  let text = '';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    text = [...d].filter(([, v]) => v.trim()).map(([k, v]) => k + ': ' + v.trim()).join('\n');
    location.href = 'mailto:aegarionhq@gmail.com?subject=' + encodeURIComponent(d.get('Interest') + ' (from aegarion.com)') + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
    $('sent').hidden = false;
  });
  $('copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; }
    catch { e.target.textContent = 'Copying was blocked by your browser'; }
    setTimeout(() => { e.target.textContent = 'Copy message'; }, 2500);
  });
}

// Spot-the-phish test
const mail = $('mail');
if (mail) {
  const flags = [...mail.querySelectorAll('.flag')];
  const count = () => flags.filter(f => f.classList.contains('on')).length + ' of 4 found';
  const show = f => { $('tt').textContent = f.dataset.t + ' (' + count() + ')'; $('td').textContent = f.dataset.d; };
  flags.forEach(f => f.addEventListener('click', () => { f.classList.add('on'); show(f); }));
  $('all').addEventListener('click', () => {
    flags.forEach(f => f.classList.add('on'));
    $('tt').textContent = 'All four warning signs';
    $('td').textContent = 'A lookalike address, a vague greeting, a rushed deadline and a payment link. Select any of them to see why.';
  });
}
})();
