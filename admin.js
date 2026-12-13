/* Review moderation. Row Level Security decides what each account may do;
   this page only reports the result, so every action checks the returned rows. */
(async () => {
  const $ = selector => document.querySelector(selector);
  const config = window.RUMYAN1X_SUPABASE;
  const message = $('#admin-message');
  const loginPanel = $('#login-panel');
  const dashboard = $('#dashboard');
  const form = $('#login-form');
  const items = $('#admin-reviews');
  const say = text => { message.textContent = text; };

  if (!config?.enabled || !config.url || !config.anonKey) {
    say('База отзывов отключена. Как её подключить, описано в SUPABASE-SETUP.md.');
    return;
  }

  say('Подключение к базе…');
  let db;
  try {
    db = await window.connectReviews();
  } catch {
    say('Не удалось загрузить библиотеку Supabase. Проверьте интернет и обновите страницу.');
    return;
  }
  say('');

  const statuses = { pending: 'На проверке', approved: 'Опубликован', rejected: 'Отклонён' };
  const actions = { approved: 'Опубликовать', rejected: 'Отклонить', delete: 'Удалить' };
  const results = { approved: 'Отзыв опубликован.', rejected: 'Отзыв отклонён.', delete: 'Отзыв удалён.' };
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function reviewCard(review) {
    const card = element('article', '', 'admin-review');
    card.dataset.id = review.id;
    const buttons = element('div', '', 'admin-actions');
    Object.entries(actions).forEach(([action, label]) => {
      if (action === review.status) return;
      const button = element('button', label, `button button-small ${action === 'approved' ? 'button-primary' : 'button-glass'}`);
      button.type = 'button';
      button.dataset.action = action;
      buttons.append(button);
    });
    card.append(
      element('div', `${statuses[review.status]}, ${new Date(review.created_at).toLocaleString('ru-RU', { dateStyle: 'long', timeStyle: 'short' })}`, 'admin-status'),
      element('h3', `${review.name}, ${review.project}`),
      element('p', review.review),
      element('p', `Оценка: ${review.rating} из 5`),
      buttons
    );
    return card;
  }

  async function refresh() {
    const { data: { session } } = await db.auth.getSession();
    loginPanel.hidden = Boolean(session);
    dashboard.hidden = !session;
    items.replaceChildren();
    if (!session) return;
    $('#signed-in').textContent = `Вы вошли как ${session.user.email}`;

    /* Without this check a regular account would see published reviews and think it is the full list */
    const admin = await db.from('review_admins').select('user_id').eq('user_id', session.user.id);
    if (admin.error) { say('Не удалось проверить права. Обновите страницу или войдите заново.'); return; }
    if (!admin.data.length) { say('У этого аккаунта нет прав модератора. Добавьте его ID в таблицу review_admins.'); return; }

    const { data, error } = await db.from('reviews')
      .select('id,name,project,rating,review,status,created_at').order('created_at', { ascending: false });
    if (error) { say('Не удалось загрузить отзывы. Обновите страницу.'); return; }
    items.replaceChildren(...(data.length ? data.map(reviewCard) : [element('p', 'Пока нет отзывов.', 'admin-empty')]));
  }

  const offline = () => say('Нет связи с базой. Проверьте интернет и попробуйте ещё раз.');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    const data = new FormData(form);
    button.disabled = true;
    say('Выполняется вход…');
    try {
      const { error } = await db.auth.signInWithPassword({ email: data.get('email'), password: data.get('password') });
      if (error) {
        say(error.status === 400 ? 'Не удалось войти. Проверьте email и пароль.' : 'Не удалось войти. Попробуйте ещё раз позже.');
        return;
      }
      form.reset();
      say('');
      await refresh();
    } catch {
      offline();
    } finally {
      button.disabled = false;
    }
  });

  $('#logout').addEventListener('click', async () => {
    say('');
    try {
      await db.auth.signOut();
      await refresh();
    } catch {
      offline();
    }
  });

  items.addEventListener('click', async event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const { action } = button.dataset;
    if (action === 'delete' && !confirm('Удалить отзыв? Вернуть его будет нельзя.')) return;
    const card = button.closest('[data-id]');
    const buttons = card.querySelectorAll('button');
    buttons.forEach(item => { item.disabled = true; });
    try {
      const table = db.from('reviews');
      const query = action === 'delete' ? table.delete() : table.update({ status: action });
      /* RLS does not raise an error for a forbidden row, it just changes nothing */
      const { data, error } = await query.eq('id', card.dataset.id).select('id');
      if (error || !data.length) {
        say('Действие не выполнено. Проверьте права администратора и обновите страницу.');
        return;
      }
      await refresh();
      say(results[action]);
    } catch {
      offline();
    } finally {
      buttons.forEach(item => { item.disabled = false; });
    }
  });

  refresh().catch(offline);
})();
