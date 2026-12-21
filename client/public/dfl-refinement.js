(() => {
  const normalize = (value) => value.replace(/\s+/g, ' ').trim();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const refineCopy = () => {
    document.querySelectorAll('h2, h3, p').forEach((node) => {
      const text = normalize(node.textContent || '');
      if (text === 'Talent is Everywhere. Access is not.') {
        node.innerHTML = 'Potential is<br />Everywhere.<br /><span class="text-white">The path should be clear.</span>';
      }
    });
  };

  const refineNav = () => {
    document.querySelectorAll('nav').forEach((nav) => {
      nav.querySelectorAll('a').forEach((link) => {
        const text = normalize(link.textContent || '');
        if (text === "What You'll Find") link.textContent = 'Ecosystem';
        if (text === 'Programs') link.remove();
      });

      if (!nav.querySelector('a[data-dfl-contact]')) {
        const joinButton = nav.querySelector('button');
        if (joinButton) {
          const contact = document.createElement('a');
          contact.href = '#contact';
          contact.textContent = 'Contact';
          contact.dataset.dflContact = 'true';
          contact.className = joinButton.className.replace(/bg-\[[^\]]+\]/g, '').replace(/text-white/g, 'text-[#1e3a8a]');
          contact.style.borderRadius = '0';
          joinButton.parentElement.insertBefore(contact, joinButton);
        }
      }

      nav.querySelectorAll('button').forEach((button) => {
        if (normalize(button.textContent || '') === 'Join the Movement') button.textContent = 'Join Us';
      });
    });
  };

  const addHeroDepth = () => {
    const hero = document.querySelector('#root section');
    if (!hero || hero.querySelector('.dfl-hero-stage')) return;
    hero.classList.add('dfl-hero');
    const stage = document.createElement('div');
    stage.className = 'dfl-hero-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '<div class="dfl-hero-orb"></div><div class="dfl-hero-chip">Explore what\'s next</div>';
    hero.appendChild(stage);

    if (!reduceMotion) {
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - .5) * 18;
        const y = ((event.clientY - rect.top) / rect.height - .5) * 18;
        stage.style.setProperty('--dfl-orb-x', `${x * -0.8}px`);
        stage.style.setProperty('--dfl-orb-y', `${y * -0.8}px`);
        stage.style.setProperty('--dfl-chip-x', `${x}px`);
        stage.style.setProperty('--dfl-chip-y', `${y}px`);
      }, { passive: true });
    }
  };

  const addReveals = () => {
    document.querySelectorAll('#root section, #root section article, #root footer > div > div:first-child').forEach((node) => {
      if (!node.classList.contains('dfl-reveal') && !node.closest('.dfl-hero-stage')) node.classList.add('dfl-reveal');
    });
    if (reduceMotion) {
      document.querySelectorAll('.dfl-reveal').forEach((node) => node.classList.add('dfl-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('dfl-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.dfl-reveal').forEach((node) => observer.observe(node));
  };

  const addProgressRail = () => {
    if (document.querySelector('.dfl-progress-rail')) return;
    const rail = document.createElement('div');
    rail.className = 'dfl-progress-rail';
    rail.setAttribute('aria-hidden', 'true');
    rail.innerHTML = '<span></span>';
    document.body.appendChild(rail);
    const bar = rail.querySelector('span');
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && max > 0) bar.style.transform = `scaleY(${Math.min(1, window.scrollY / max)})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  };

  const cursor = () => {
    if (reduceMotion || !window.matchMedia('(pointer:fine)').matches) return;
    document.addEventListener('pointermove', (event) => {
      document.documentElement.style.setProperty('--dfl-cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--dfl-cursor-y', `${event.clientY}px`);
    }, { passive: true });
    document.addEventListener('pointerover', (event) => {
      if (event.target.closest('a,button,input,textarea,[role="button"]')) document.body.classList.add('dfl-cursor-active');
    });
    document.addEventListener('pointerout', (event) => {
      if (event.target.closest('a,button,input,textarea,[role="button"]')) document.body.classList.remove('dfl-cursor-active');
    });
  };

  const enhance = () => {
    refineCopy();
    refineNav();
    addHeroDepth();
    addReveals();
    addProgressRail();
  };

  const observer = new MutationObserver(enhance);
  observer.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  window.addEventListener('load', () => { enhance(); cursor(); });
})();
