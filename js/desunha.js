(() => {
  const form = document.querySelector('#booking-form');
  const serviceSelect = document.querySelector('#service');
  const dateInput = document.querySelector('#date');
  const status = document.querySelector('#form-status');
  const todayLocal = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  };
  dateInput.min = todayLocal();
  document.querySelector('#year').textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav-principal');
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('[aria-hidden="true"]')?.setAttribute('aria-hidden', 'true');
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  document.querySelectorAll('.select-service').forEach(button => {
    button.addEventListener('click', () => {
      serviceSelect.value = button.dataset.service;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
      status.textContent = `${button.dataset.service} selecionado. Complete os outros campos para preparar seu pedido.`;
      document.querySelector('#pre-agendar').scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => serviceSelect.focus({ preventScroll: true }), 450);
    });
  });

  const validators = {
    service: value => value ? '' : 'Escolha um serviço.',
    name: value => value.trim().length >= 2 ? '' : 'Informe seu nome (pelo menos 2 caracteres).',
    date: value => !value ? 'Escolha uma data.' : value < todayLocal() ? 'Escolha hoje ou uma data futura.' : '',
    period: value => value ? '' : 'Escolha um período.'
  };
  const fieldNames = ['service', 'name', 'date', 'period'];
  fieldNames.forEach(name => {
    const field = document.getElementById(name);
    field.addEventListener('input', () => validateField(field, false));
    field.addEventListener('change', () => validateField(field, false));
  });
  function validateField(field, announce = true) {
    const message = validators[field.name](field.value);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(`${field.name}-error`).textContent = message;
    if (message && announce) field.focus();
    return !message;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = '';
    const fields = fieldNames.map(name => document.getElementById(name));
    const invalid = fields.filter(field => !validateField(field, false));
    if (invalid.length) {
      status.textContent = 'Confira os campos destacados para continuar.';
      invalid[0].focus();
      return;
    }
    const friendlyDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' })
      .format(new Date(`${dateInput.value}T12:00:00Z`));
    const name = document.querySelector('#name').value.trim();
    const service = serviceSelect.value;
    const period = document.querySelector('#period').value;
    const message = `Olá! Meu nome é ${name}. Gostaria de consultar a disponibilidade para *${service}*, em ${friendlyDate}, no período da ${period.toLowerCase()}. Sei que este é um pedido de pré-agendamento e aguardo a confirmação do estúdio. (Mensagem preparada pelo site demonstrativo.)`;
    // Número de teste fictício: substituir pelo telefone oficial antes de usar.
    const whatsappDemoNumber = '5511999999999';
    const whatsappUrl = `https://wa.me/${whatsappDemoNumber}?text=${encodeURIComponent(message)}`;
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (opened) {
      status.textContent = 'Mensagem preparada. Revise os dados na conversa do WhatsApp demonstrativo e envie se desejar.';
    } else {
      status.innerHTML = 'O navegador bloqueou a nova janela. <a href="' + whatsappUrl + '" target="_blank" rel="noopener noreferrer">Toque aqui para abrir o WhatsApp demonstrativo</a>.';
    }
  });
})();