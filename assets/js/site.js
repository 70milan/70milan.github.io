// Typed heading, theme toggle, footer year, and the RealTime Context Engine release link.

(function () {
  var text = document.getElementById('typed');
  var cur = document.getElementById('cur');
  if (!text || !cur) return;
  var heading = text.parentNode;

  // Each step sets data-step on the heading; site.css gives each one its own colour.
  var steps = [
    { text: 'Milan Barot', key: 'name', hold: 5200 },
    { text: 'Data Engineer', key: 'de', hold: 3200 },
    { text: 'ETL Developer', key: 'etl', hold: 3200 },
    { text: 'SQL Server Developer', key: 'sql', hold: 3200 }
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function type(str) {
    cur.classList.add('typing');
    var i = 0;
    return new Promise(function (done) {
      (function next() {
        text.textContent = str.slice(0, ++i);
        if (i < str.length) setTimeout(next, 140 + Math.random() * 100);
        else { cur.classList.remove('typing'); done(); }
      })();
    });
  }

  function erase() {
    cur.classList.add('typing');
    return new Promise(function (done) {
      (function next() {
        text.textContent = text.textContent.slice(0, -1);
        if (text.textContent.length) setTimeout(next, 80);
        else { cur.classList.remove('typing'); done(); }
      })();
    });
  }

  async function loop() {
    text.textContent = '';
    await wait(800);
    for (var n = 0; ; n = (n + 1) % steps.length) {
      var s = steps[n];
      heading.setAttribute('data-step', s.key);
      await type(s.text);
      await wait(s.hold);
      await erase();
      await wait(700);
    }
  }
  loop();
})();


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
    fetch('https://api.github.com/repos/mjulez70/jobandit/releases/latest')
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
