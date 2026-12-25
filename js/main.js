// زر الوضع الليلي: الميزة الوحيدة في جافا سكريبت
// الاختيار يُحفظ في localStorage ليبقى بعد تحديث الصفحة
const button = document.getElementById('theme-button');

// عند فتح الصفحة: طبّق الاختيار المحفوظ
if (localStorage.getItem('restaurant-theme') === 'dark') {
  document.body.classList.add('dark-theme');
  button.textContent = 'الوضع النهاري';
}

// عند الكبس على الزر: بدّل الوضع واحفظ الاختيار
button.addEventListener('click', function () {
  document.body.classList.toggle('dark-theme');
  const isDark = document.body.classList.contains('dark-theme');
  button.textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
  localStorage.setItem('restaurant-theme', isDark ? 'dark' : 'light');
});
