(function () {
  var s = document.currentScript;
  var base = new URL('./', s.src).href;
  var f = document.createElement('iframe');
  f.src = base;
  f.title = 'Кабинет брокера .Sense — инструкция по тестированию для сотрудников';
  f.loading = 'lazy';
  f.style.cssText = 'display:block;width:100%;border:0;height:' + (s.dataset.height || '100vh');
  s.parentNode.insertBefore(f, s);
})();
