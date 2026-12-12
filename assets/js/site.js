// Theme toggle, footer year, and the RealTime Context Engine release link.

(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-btn');

  function current() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function label() {
    if (btn) btn.textContent = current() === 'dark' ? 'light' : 'dark';
  }

  if (btn) {
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
    label();
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Point the download link straight at the newest .exe if GitHub answers.
  var dl = document.getElementById('release-link');
  if (dl && window.fetch) {
    fetch('https://api.github.com/repos/mjulez70/realtimecontextengine/releases/latest')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        var exe = (data.assets || []).find(function (a) { return /\.exe$/i.test(a.name); });
        if (exe) {
          dl.href = exe.browser_download_url;
          dl.textContent = 'Download for Windows (' + data.tag_name + ')';
        }
      })
      .catch(function () { /* keep the releases page link */ });
  }
})();
