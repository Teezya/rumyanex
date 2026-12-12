/* Reviews. With Supabase enabled (see supabase-config.js) reviews are stored and
   moderated in the database. Otherwise the form opens a ready message in Telegram. */
(() => {
  const TELEGRAM = 'https://t.me/barsikmachi';
  const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  const config = window.RUMYAN1X_SUPABASE;
  const useDatabase = Boolean(config?.enabled && config.url && config.anonKey);
  const form = document.querySelector('#review-form');
  const list = document.querySelector('#reviews-list');
  const feedback = document.querySelector('#form-feedback');
  const button = form.querySelector('button[type=submit]');

  const connect = useDatabase ? new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SDK;
    script.onload = () => resolve(window.supabase.createClient(config.url, config.anonKey));
    script.onerror = reject;
    document.head.append(script);
  }) : null;

  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  async function loadReviews() {
    const client = await connect;
    const { data, error } = await client.from('reviews')
      .select('id,name,project,rating,review,created_at')
      .eq('status', 'approved').order('created_at', { ascending: false });
    if (error || !data.length) return;
    list.replaceChildren(...data.map(item => {
      const card = element('article', '', 'review-card');
      const top = element('div', '', 'review-card-top');
      top.append(element('span', item.project), element('span', `${item.rating} из 5`));
      const bottom = element('div', '', 'review-card-bottom');
      const date = new Date(item.created_at).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long' });
      bottom.append(element('strong', item.name), element('time', date));
      card.append(top, element('blockquote', item.review), bottom);
      return card;
    }));
  }

  function sendToTelegram(review) {
    const text = ['Отзыв для RUMYAN1X', `Имя: ${review.name}\nПроект: ${review.project}\nОценка: ${review.rating}/5`,
      review.review, 'Разрешаю связаться со мной и опубликовать отзыв.'].join('\n\n');
    const result = window.openTelegramDraft(TELEGRAM, text);
    const link = element('a', 'Открыть ещё раз');
    link.href = result.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    feedback.replaceChildren('Отзыв подготовлен и открыт в Telegram. Нажмите там «Отправить». ', link);
    if (result.fits) return;
    const full = element('textarea', text, 'copy-fallback');
    full.readOnly = true;
    full.setAttribute('aria-label', 'Текст отзыва');
    feedback.replaceChildren('Отзыв длинный. Скопируйте текст и вставьте его в чат Telegram. ', link, full);
    result.copied.then(copied => {
      if (copied) feedback.firstChild.textContent = 'Отзыв длинный, поэтому текст уже скопирован. Вставьте его в чат Telegram. ';
    });
  }

  /* minlength and required accept spaces, the database does not */
  const minimum = { name: 2, project: 2, review: 20 };
  const checkLength = name => {
    const field = form.elements[name];
    const short = field.value.trim().length < minimum[name];
    field.setCustomValidity(field.value && short ? `Введите не меньше ${minimum[name]} символов без учёта пробелов по краям.` : '');
  };
  Object.keys(minimum).forEach(name => form.elements[name].addEventListener('input', () => checkLength(name)));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(form);
    const review = {
      name: data.get('name').trim(),
      project: data.get('project').trim(),
      rating: Number.parseInt(data.get('rating'), 10),
      review: data.get('review').trim()
    };
    if (!useDatabase) { sendToTelegram(review); return; }
    button.disabled = true;
    try {
      const client = await connect;
      const { error } = await client.from('reviews').insert({ ...review, permission_to_contact: true, status: 'pending' });
      if (error) throw error;
      form.reset();
      feedback.textContent = 'Отзыв сохранён и отправлен на проверку.';
    } catch {
      sendToTelegram(review);
    } finally {
      button.disabled = false;
    }
  });

  if (useDatabase) {
    document.querySelector('#review-how').textContent = 'Отзыв сохранится и появится на сайте после проверки.';
    button.textContent = 'Отправить на проверку';
    loadReviews().catch(() => {});
  }
})();
