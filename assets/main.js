(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var heroVisual = document.getElementById('heroVisual');
  var highFiveBtn = document.getElementById('highFiveBtn');
  var happyBtn = document.getElementById('happyBtn');
  var finalHappyBtn = document.getElementById('finalHappyBtn');
  var backTop = document.getElementById('backTop');
  var moodQuote = document.getElementById('moodQuote');
  var moodLabel = document.getElementById('moodLabel');
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toastTimer;
  var happyTimer;
  var quoteIndex = 0;

  var quotes = [
    { text: '“别急着长大，先为今天找到一件开心的小事。”', label: '快乐指数：100%' },
    { text: '“吃饱一点，开心一点，喜欢这个世界多一点。”', label: '元气指数：满格！' },
    { text: '“今天没遇见好事？那就自己制造一件吧！”', label: '好运指数：上升中' },
    { text: '“把烦恼揉成一团，丢进昨天。今天只管向前。”', label: '烦恼指数：已清零' },
    { text: '“你笑起来的样子，也值得被认真收藏。”', label: '可爱指数：爆表！' }
  ];

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toastText.textContent = message;
    toast.classList.add('show');
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('show');
    }, 2800);
  }

  function cheerDragon() {
    window.clearTimeout(happyTimer);
    heroVisual.classList.remove('super-happy');
    void heroVisual.offsetWidth;
    heroVisual.classList.add('super-happy');
    happyTimer = window.setTimeout(function () {
      heroVisual.classList.remove('super-happy');
    }, 1700);
  }

  function launchConfetti(amount) {
    if (reduceMotion) return;
    var colors = ['#ffd94f', '#df7048', '#719565', '#ee9b91', '#fff09a'];
    for (var i = 0; i < amount; i += 1) {
      var piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = (Math.random() * 100) + 'vw';
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--drift', (Math.random() * 240 - 120) + 'px');
      piece.style.setProperty('--spin', (Math.random() * 900 - 450) + 'deg');
      piece.style.animationDelay = (Math.random() * 0.45) + 's';
      piece.style.animationDuration = (1.8 + Math.random() * 1.4) + 's';
      if (i % 3 === 0) piece.style.borderRadius = '50%';
      document.body.appendChild(piece);
      window.setTimeout(function (element) {
        return function () { element.remove(); };
      }(piece), 3800);
    }
  }

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px' });

    document.querySelectorAll('.reveal').forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (element) {
      element.classList.add('is-visible');
    });
  }

  if ('IntersectionObserver' in window) {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var isActive = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    ['about', 'personality', 'adventures', 'friendship'].forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  highFiveBtn.addEventListener('click', function () {
    cheerDragon();
    launchConfetti(22);
    showToast('击掌成功！今天也要元气满满。');
    highFiveBtn.innerHTML = '<span aria-hidden="true">💛</span> 击掌成功！';
    window.setTimeout(function () {
      highFiveBtn.innerHTML = '<span aria-hidden="true">✋</span> 再击一次掌';
    }, 1800);
  });

  happyBtn.addEventListener('click', function () {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    moodQuote.classList.add('changing');
    window.setTimeout(function () {
      moodQuote.textContent = quotes[quoteIndex].text;
      moodLabel.textContent = quotes[quoteIndex].label;
      moodQuote.classList.remove('changing');
    }, reduceMotion ? 0 : 200);
    launchConfetti(16);
  });

  finalHappyBtn.addEventListener('click', function () {
    launchConfetti(48);
    showToast('祝福已收好：愿你一直好奇，一直开心！');
  });

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
})();
