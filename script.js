(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Header and mobile menu */
  const header = $('.site-header');
  const updateHeader = () => header?.classList.toggle('is-stuck', scrollY > 24);
  updateHeader();

  const menuButton = $('.menu-toggle');
  const menu = $('#mobile-menu');
  if (menuButton && menu) {
    const setMenu = open => {
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
      $$('main, .site-footer').forEach(element => { element.inert = open; });
    };
    menuButton.addEventListener('click', () => setMenu(menu.hidden));
    $$('a', menu).forEach(link => link.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) { setMenu(false); menuButton.focus(); }
    });
    matchMedia('(min-width: 1001px)').addEventListener('change', () => setMenu(false));
  }

  /* Reveal on scroll */
  const reveal = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach(element => observer.observe(element));
  } else {
    reveal.forEach(element => element.classList.add('is-visible'));
  }

  /* Hero parallax and the mobile timeline share one frame loop */
  const stage = $('.hero');
  const steps = $('.steps');
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let frame = 0;
  const queue = () => { if (!frame) frame = requestAnimationFrame(render); };
  function render() {
    frame = 0;
    if (stage && !reduced && scrollY < innerHeight * 1.2) {
      current.x += (target.x - current.x) * .08;
      current.y += (target.y - current.y) * .08;
      stage.style.setProperty('--px', current.x.toFixed(3));
      stage.style.setProperty('--py', current.y.toFixed(3));
      stage.style.setProperty('--sy', String(Math.round(scrollY)));
      if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > .004) queue();
    }
    if (steps && innerWidth <= 900) {
      const box = steps.getBoundingClientRect();
      const progress = (innerHeight * .6 - box.top) / box.height;
      steps.style.setProperty('--vp', Math.min(1, Math.max(0, progress)).toFixed(3));
    }
  }
  addEventListener('scroll', () => { updateHeader(); queue(); }, { passive: true });
  if (stage && finePointer && !reduced) {
    stage.addEventListener('pointermove', event => {
      target.x = event.clientX / innerWidth * 2 - 1;
      target.y = event.clientY / innerHeight * 2 - 1;
      queue();
    });
  }
  queue();

  /* Light that follows the cursor across service cards */
  if (finePointer) {
    $$('.glow').forEach(card => card.addEventListener('pointermove', event => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    }));
  }

  /* Tech stack notes */
  const note = $('#stack-note');
  const techs = $$('.tech');
  const showTech = button => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    techs.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    note.textContent = `${button.textContent.trim()}. ${button.dataset.note}`;
  };
  techs.forEach(button => {
    button.addEventListener('click', () => showTech(button));
    button.addEventListener('focus', () => showTech(button));
    if (finePointer) button.addEventListener('pointerenter', () => showTech(button));
  });

  /* Process timeline */
  const stepItems = $$('.step');
  const showStep = index => {
    steps.style.setProperty('--at', String(index));
    stepItems.forEach((item, i) => {
      item.classList.toggle('is-active', i === index);
      item.classList.toggle('is-done', i < index);
      const head = $('.step-head', item);
      if (i === index) head.setAttribute('aria-current', 'step');
      else head.removeAttribute('aria-current');
    });
  };
  stepItems.forEach((item, i) => {
    const head = $('.step-head', item);
    head.addEventListener('click', () => showStep(i));
    if (finePointer) head.addEventListener('pointerenter', () => showStep(i));
  });

  /* Case dialogs, also reachable by a direct link such as #case-modo */
  const openCase = id => {
    const dialog = document.getElementById(id);
    if (!dialog || dialog.open) return;
    dialog.showModal();
    $('.case-scroll', dialog).scrollTop = 0;
  };
  $$('[data-case]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    openCase(link.dataset.case);
  }));
  $$('dialog.case').forEach(dialog => dialog.addEventListener('click', event => {
    const closer = event.target.closest('[data-close]');
    if (event.target !== dialog && !closer) return;
    const anchor = closer?.getAttribute('href');
    if (anchor) event.preventDefault();
    dialog.close();
    /* Scroll only after the dialog has closed and returned focus */
    if (anchor) requestAnimationFrame(() => {
      history.pushState(null, '', anchor);
      $(anchor).scrollIntoView();
    });
  }));
  if (/^#case-[a-z]+$/.test(location.hash)) openCase(location.hash.slice(1));

  /* Opens a Telegram chat with the message as a draft. t.me rejects URLs longer than
     about 4 KB, so a long message goes to the clipboard and the chat opens empty.
     Pass open = false outside a click handler: browsers block such popups. */
  window.openTelegramDraft = (chat, text, open = true) => {
    const draft = `${chat}?text=${encodeURIComponent(text)}`;
    const fits = draft.length <= 3700;
    const copied = fits ? Promise.resolve(false)
      : (navigator.clipboard?.writeText(text) ?? Promise.reject()).then(() => true, () => false);
    const url = fits ? draft : chat;
    if (open) window.open(url, '_blank', 'noopener,noreferrer');
    return { url, fits, copied };
  };

  /* Project request */
  const form = $('#contact-form');
  if (!form) return;
  const telegram = form.getAttribute('action');
  const done = $('#form-done');
  const preview = $('#form-message');
  const openLink = $('#form-open');
  const copyButton = $('#form-copy');
  const hint = $('#form-done-hint');
  const fields = form.elements;
  const errors = {
    name: 'Напишите, как к вам обращаться.',
    contact: 'Укажите Telegram, телефон или email.',
    type: 'Выберите тип проекта.',
    task: 'Опишите задачу хотя бы в двух словах.'
  };
  const value = name => fields[name].value.trim();
  const validate = name => {
    const field = fields[name];
    const ok = value(name).length >= (name === 'contact' || name === 'task' ? 3 : 1);
    const message = document.getElementById(`${field.id}-e`);
    field.setAttribute('aria-invalid', String(!ok));
    field.setAttribute('aria-describedby', message.id);
    message.textContent = ok ? '' : errors[name];
    return ok;
  };
  const revalidate = name => {
    if (fields[name].getAttribute('aria-invalid') === 'true') validate(name);
  };
  Object.keys(errors).forEach(name => fields[name].addEventListener('input', () => revalidate(name)));

  const showForm = () => { done.hidden = true; form.hidden = false; };

  $$('[data-project-type]').forEach(link => link.addEventListener('click', () => {
    showForm();
    fields.type.value = link.dataset.projectType;
    revalidate('type');
  }));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = Object.keys(errors).filter(name => !validate(name));
    if (invalid.length) { fields[invalid[0]].focus(); return; }
    const details = [
      `Имя: ${value('name')}`,
      `Контакт: ${value('contact')}`,
      `Тип проекта: ${value('type')}`
    ];
    if (value('budget')) details.push(`Бюджет: ${value('budget')}`);
    const text = ['Здравствуйте! Хочу обсудить проект.', details.join('\n'), `Задача:\n${value('task')}`].join('\n\n');
    preview.textContent = text;
    copyButton.textContent = 'Скопировать текст';
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: 'center', behavior: 'instant' });
    const result = window.openTelegramDraft(telegram, text);
    openLink.href = result.url;
    hint.textContent = result.fits
      ? 'Telegram откроется в новой вкладке. Проверьте текст и нажмите «Отправить». Если поле ввода пустое, скопируйте сообщение отсюда.'
      : 'Описание получилось подробным, поэтому текст нужно вставить в чат вручную. Скопируйте его и откройте Telegram.';
    result.copied.then(copied => {
      if (!copied) return;
      hint.textContent = 'Описание получилось подробным, поэтому текст уже скопирован. Вставьте его в открывшийся чат Telegram и отправьте.';
      copyButton.textContent = 'Скопировано';
    });
  });

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preview.textContent);
      copyButton.textContent = 'Скопировано';
    } catch {
      getSelection().selectAllChildren(preview);
      copyButton.textContent = 'Текст выделен, скопируйте его';
    }
  });
  $('#form-edit').addEventListener('click', () => { showForm(); fields.task.focus(); });
})();
