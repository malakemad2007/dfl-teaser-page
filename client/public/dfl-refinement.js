(() => {
  const normalize = (value) => value.replace(/\s+/g, ' ').trim();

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

  const cursor = () => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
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

  const refine = () => { refineCopy(); refineNav(); };
  const observer = new MutationObserver(refine);
  observer.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  window.addEventListener('load', () => { refine(); cursor(); });
})();
