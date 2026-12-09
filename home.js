
(() => {
  const boot = document.getElementById('bootScreen');
  if (boot) {
    const hide = () => window.setTimeout(() => boot.classList.add('hide'), 950);
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  const audio = document.getElementById('siteAudio');
  const soundButton = document.getElementById('soundToggle');
  if (audio && soundButton) {
    audio.volume = 0.22;
    soundButton.addEventListener('click', async () => {
      if (audio.paused) {
        try { await audio.play(); soundButton.setAttribute('aria-label', 'Turn sound off'); soundButton.querySelector('.sound-label').textContent = 'sound on'; }
        catch { soundButton.querySelector('.sound-label').textContent = 'tap again'; }
      } else {
        audio.pause();
        soundButton.setAttribute('aria-label', 'Turn sound on');
        soundButton.querySelector('.sound-label').textContent = 'sound off';
      }
    });
  }

  const screen = document.querySelector('.ipod-screen');
  const sections = ['home', 'about', 'work', 'contact'];
  const destinations = ['index.html#home', 'index.html#about', 'projects.html', 'contact.html'];
  const page = location.pathname.split('/').pop();
  let current = page === 'projects.html' ? 2 : page === 'contact.html' ? 3 : 0;
  const updateScreen = () => {
    if (screen) screen.textContent = `${String(current + 1).padStart(2, '0')} · ${sections[current]}`;
  };
  const move = direction => {
    current = (current + direction + sections.length) % sections.length;
    const target = document.getElementById(sections[current]);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else location.href = destinations[current];
    updateScreen();
  };
  document.querySelectorAll('[data-ipod="prev"]').forEach(b => b.addEventListener('click', () => move(-1)));
  document.querySelectorAll('[data-ipod="next"]').forEach(b => b.addEventListener('click', () => move(1)));
  document.querySelectorAll('[data-ipod="menu"]').forEach(b => b.addEventListener('click', () => {
    current = 0;
    const target = document.getElementById('home');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    updateScreen();
  }));
  document.querySelectorAll('[data-ipod="play"]').forEach(b => b.addEventListener('click', () => {
    const sound = document.getElementById('soundToggle');
    if (sound) sound.click();
  }));
  updateScreen();

  const slides = [...document.querySelectorAll('.slide-art')];
  if (slides.length) {
    const titles = [
      ['Dota 2', 'match prediction.', 'A machine-learning project exploring match outcomes, model experiments and an API-based prediction workflow.', ['PYTHON','SCIKIT-LEARN','MLFLOW']],
      ['AllergenAI', 'recipe alternatives.', 'An AI-assisted recipe concept focused on allergen-sensitive ingredients and context-aware substitutions.', ['PYTHON','LLM CONCEPTS','NLP']],
      ['Enormity Scan', 'crime analytics.', 'A Power BI dashboard exploring crime severity, regional patterns and safety indicators.', ['POWER BI','DAX','EDA']],
      ['Hydroelectric', 'power plant model.', 'A working model built during a college workshop to demonstrate hydroelectric power generation.', ['PROTOTYPING','ENGINEERING','SUSTAINABILITY']]
    ];
    let active = 0;
    const showSlide = index => {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === active));
      const title = document.getElementById('slide-title');
      const description = document.getElementById('slide-description');
      const count = document.getElementById('slide-count');
      const tags = document.getElementById('slide-tags');
      if (title) title.innerHTML = `${titles[active][0]}<br><em>${titles[active][1]}</em>`;
      if (description) description.textContent = titles[active][2];
      if (count) count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      if (tags) tags.innerHTML = titles[active][3].map(tag => `<span>${tag}</span>`).join('');
    };
    document.getElementById('slide-next')?.addEventListener('click', () => showSlide(active + 1));
    document.getElementById('slide-prev')?.addEventListener('click', () => showSlide(active - 1));
    showSlide(0);
  }
  // Custom cursor
  const cursorRing = document.querySelector('.cursor-ring');
  const cursorDot = document.querySelector('.cursor-dot');

  if (cursorRing && cursorDot && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorRing.style.opacity = '1';
      cursorDot.style.opacity = '1';

      cursorRing.style.left = `${e.clientX}px`;
      cursorRing.style.top = `${e.clientY}px`;

      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mousedown', () => {
      cursorRing.classList.add('cursor-click');
    });

    document.addEventListener('mouseup', () => {
      cursorRing.classList.remove('cursor-click');
    });

    document.querySelectorAll('a, button, [role="button"]').forEach((item) => {
      item.addEventListener('mouseenter', () => cursorRing.classList.add('cursor-hover'));
      item.addEventListener('mouseleave', () => cursorRing.classList.remove('cursor-hover'));
    });
  }
    // ===== CUSTOM CURSOR =====
  const cursorRing = document.querySelector('.cursor-ring');
  const cursorDot = document.querySelector('.cursor-dot');

  if (cursorRing && cursorDot && window.matchMedia('(pointer: fine)').matches) {
    document.documentElement.classList.add('has-custom-cursor');

    document.addEventListener('mousemove', (e) => {
      cursorRing.style.left = `${e.clientX}px`;
      cursorRing.style.top = `${e.clientY}px`;

      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll('a, button, [role="button"]').forEach((element) => {
      element.addEventListener('mouseenter', () => {
        cursorRing.classList.add('is-hover');
      });

      element.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('is-hover');
      });
    });
  }
})();
