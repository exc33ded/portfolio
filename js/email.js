(() => {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const btn = form.querySelector('button');
  const say = (msg, kind) => { status.textContent = msg; status.dataset.kind = kind || ''; };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = [...form.elements].find(f => f.willValidate && !f.checkValidity());
    if (bad) {
      say(bad.type === 'email' && bad.value ? 'That email address looks incomplete.' : `Please fill in ${bad.labels[0].textContent.toLowerCase()}.`, 'error');
      bad.focus();
      return;
    }
    if (!window.emailjs) { say('The mail service did not load. Email me directly at msarim9662@gmail.com.', 'error'); return; }

    btn.disabled = true;
    say('Sending…');
    emailjs.init('BivHA8W_QCMw1prYC');
    emailjs.sendForm('service_v2zyloj', 'template_hp6gyis', form)
      .then(() => { form.reset(); say('Sent. I will reply to the address you gave.', 'ok'); })
      .catch(() => say('Could not send. Try again, or email msarim9662@gmail.com.', 'error'))
      .finally(() => { btn.disabled = false; });
  });
})();
