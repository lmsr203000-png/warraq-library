// ترشيح الكتب بحسب القسم دون إعادة تحميل الصفحة.
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('[data-category]').forEach(book => {
      book.hidden = button.dataset.filter !== 'الكل' && book.dataset.category !== button.dataset.filter;
    });
  });
});
// إظهار كلمة المرور باختيار المستخدم، دون حفظها.
document.querySelectorAll('.password-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.getAttribute('aria-controls'));
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = window.WarraqI18n.t(show ? 'إخفاء' : 'إظهار');
    button.setAttribute('aria-pressed', String(show));
  });
});
document.querySelectorAll('.account-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    status.hidden = false;
    status.textContent = window.WarraqI18n.t('تم التحقق من الحقول بنجاح. هذا النموذج تعليمي ولا ينشئ حسابًا فعليًا أو يسجّل الدخول.');
    form.querySelector('[name="password"]').value = '';
    status.focus();
  });
});
