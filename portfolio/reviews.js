(() => {
 const form=document.querySelector('#review-form'); if(!form)return;
 const feedback=document.querySelector('#form-feedback');
 form.addEventListener('submit', async (event)=>{
  event.preventDefault(); if(!form.reportValidity())return;
  const telegramWindow=window.open('https://t.me/barsikmachi','_blank','noopener,noreferrer');
  const data=new FormData(form);
  const message=['Отзыв для Rumyan1x','Имя: '+data.get('name'),'Проект: '+data.get('project'),'Оценка: '+data.get('rating'),'Отзыв: '+data.get('review'),'Разрешение на связь: да'].join('\n');
  try { await navigator.clipboard.writeText(message); feedback.textContent='Текст скопирован. Откройте Telegram и вставьте сообщение в чат.'; }
  catch { feedback.textContent='Не удалось скопировать автоматически. Текст ниже можно выделить вручную.'; const area=document.createElement('textarea'); area.value=message; area.setAttribute('readonly',''); area.className='copy-fallback'; form.append(area); area.focus(); area.select(); }
  if(!telegramWindow) feedback.textContent += ' Если Telegram не открылся, перейдите по ссылке в шапке.';
 });
})();
