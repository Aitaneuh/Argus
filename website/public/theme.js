// Applies the saved theme (or the system one) before the page paints, so it never flashes
;(function () {
  var saved = null
  try {
    saved = localStorage.getItem('theme')
  } catch (e) {}
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta && dark) meta.setAttribute('content', '#0e1013')
})()
