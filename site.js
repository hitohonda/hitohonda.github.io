// 全ページ共通：300px以上スクロールすると先頭へのボタンを表示。
(() => {
  const button = document.querySelector('.floating-page-top');
  if (!button) return;
  const update = () => { button.hidden = window.scrollY < 300; };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('pageshow', update);
  update();
})();
