(() => {
  'use strict';
  const facebook = 'https://www.facebook.com/p/%E9%87%91%E5%9F%8E%E8%B7%86%E6%8B%B3%E9%81%93%E9%A4%A8-%E9%9B%99%E5%92%8C%E9%A4%A8-61573182202979/';
  document.querySelectorAll('[data-facebook]').forEach(link => { link.href = facebook; });

  const menuButton = document.querySelector('.menu-button');
  const menu = document.querySelector('#mobile-menu');
  function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', '開啟導覽選單'); }
  menuButton.addEventListener('click', () => { const isOpen = menuButton.getAttribute('aria-expanded') === 'true'; menu.hidden = isOpen; menuButton.setAttribute('aria-expanded', String(!isOpen)); menuButton.setAttribute('aria-label', isOpen ? '開啟導覽選單' : '關閉導覽選單'); });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!menu.hidden && !event.target.closest('.site-header')) closeMenu(); });
  window.matchMedia('(min-width: 981px)').addEventListener('change', closeMenu);

  document.querySelectorAll('[data-schedule]').forEach(button => {
    button.addEventListener('click', () => {
      const value = button.dataset.schedule;
      document.querySelectorAll('[data-schedule]').forEach(item => { const selected = item === button; item.classList.toggle('is-active', selected); item.setAttribute('aria-pressed', String(selected)); });
      document.querySelectorAll('[data-day]').forEach(row => { row.hidden = value !== 'all' && row.dataset.day !== value; });
    });
  });

  const dialog = document.querySelector('.booking-dialog');
  const grade = document.querySelector('#grade');
  const preferredTime = document.querySelector('#preferred-time');
  const message = document.querySelector('#inquiry-message');
  const status = document.querySelector('#copy-status');
  let bookingTrigger = null;
  function updateMessage() {
    message.value = `芊芊教練您好，我想詢問孩子的免費跆拳道體驗課。\n孩子目前的學習階段：${grade.value}\n方便的時段：${preferredTime.value}\n想請您協助確認適合的班別、體驗日期、上課地點與需要準備的用品，並了解正式課程費用。謝謝！`;
    status.textContent = '訊息尚未送出，預約以教練回覆為準。';
  }
  grade.addEventListener('change', updateMessage);
  preferredTime.addEventListener('change', updateMessage);
  updateMessage();
  document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => { bookingTrigger = button; closeMenu(); dialog.showModal(); document.body.classList.add('dialog-open'); }));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); bookingTrigger?.focus(); });
  document.querySelector('#inquiry-form').addEventListener('submit', async event => {
    event.preventDefault();
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(message.value);
      status.textContent = '已複製！前往粉專貼上訊息，待教練確認預約。';
    } catch {
      message.focus(); message.select();
      status.textContent = '已選取訊息，請長按或按 Ctrl / ⌘ + C 複製，再到粉專貼上。';
    }
  });
})();
