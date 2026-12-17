// 共用小功能：複製按鈕。在任何元素加 data-copy="要複製的文字" 就會出現複製效果。
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-copy]');
  if (!b) return;
  navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () {
    var t = b.textContent; b.textContent = '已複製'; setTimeout(function () { b.textContent = t; }, 1200);
  });
});
