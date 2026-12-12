(() => {
 const form=document.querySelector('#review-form');
 const list=document.querySelector('#reviews-list');
 const feedback=document.querySelector('#form-feedback');
 const cfg=window.RUMYAN1X_SUPABASE;
 const ready=()=>window.supabase && cfg && cfg.url && cfg.anonKey;
 let client=null;
 if(ready()) client=window.supabase.createClient(cfg.url,cfg.anonKey);
 const escapeHtml=(v)=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function loadReviews(){
  if(!list)return;
  if(!client){list.innerHTML='<div class="reviews-empty"><span class="empty-mark">R.</span><p class="empty-label">БАЗА ЕЩЁ НЕ ПОДКЛЮЧЕНА</p><h3>Отзывы скоро появятся здесь.</h3><p>Отправка отзывов станет доступна после настройки Supabase.</p></div>';return;}
  const {data,error}=await client.from('reviews').select('id,name,project,rating,review,created_at').eq('status','approved').order('created_at',{ascending:false});
  if(error){list.innerHTML='<p class="reviews-loading">Не удалось загрузить отзывы. Попробуйте обновить страницу позже.</p>';return;}
  if(!data.length){list.innerHTML='<div class="reviews-empty"><span class="empty-mark">R.</span><p class="empty-label">ПОКА НЕТ ОПУБЛИКОВАННЫХ ОТЗЫВОВ</p><h3>Первый отзыв может быть вашим.</h3><p>Публикую только реальные отзывы после проверки и согласия автора.</p></div>';return;}
  list.innerHTML=data.map(r=>`<article class="review-card"><div class="review-card-top"><span>${escapeHtml(r.project)}</span><span>${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><blockquote>${escapeHtml(r.review)}</blockquote><div class="review-card-bottom"><strong>${escapeHtml(r.name)}</strong><time>${new Date(r.created_at).toLocaleDateString('ru-RU',{year:'numeric',month:'long'})}</time></div></article>`).join('');
 }
 if(form){form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;if(!client){feedback.textContent='Сначала нужно завершить подключение Supabase. Проверьте настройки проекта.';return;}
  const d=new FormData(form);const payload={name:String(d.get('name')).trim(),project:String(d.get('project')).trim(),rating:Number(String(d.get('rating')).split('/')[0]),review:String(d.get('review')).trim(),permission_to_contact:d.get('permission')==='on',status:'pending'};
  const button=form.querySelector('button[type=submit]');button.disabled=true;button.textContent='Отправляем…';feedback.textContent='';
  const {error}=await client.from('reviews').insert(payload);
  button.disabled=false;button.innerHTML='Отправить на проверку <span>↗</span>' ;
  if(error){feedback.textContent='Не удалось отправить отзыв. Проверьте подключение и попробуйте ещё раз.';return;}
  form.reset();feedback.textContent='Спасибо! Отзыв сохранён и отправлен на модерацию. После проверки он появится на сайте.';
 });}
 loadReviews();
})();
