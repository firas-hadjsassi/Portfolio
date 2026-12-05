/**
 * Portfolio Personnel — Firas Hadj Sassi
 * JavaScript Vanilla modulaire, accessible et performant
 */

'use strict';

/* ==========================================================================
   CONFIGURATION RAPIDE (MODIFIEZ VOS COORDONNÉES ICI)
   ========================================================================== */
const PROFILE_CONFIG = {
  email: 'hadjsassi.firas@gmail.com',
  phone: '+216 XX XXX XXX',             // À remplacer par votre numéro de téléphone
  location: 'Sfax, Tunisie',            // Votre localisation
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   1. SYNCHRONISATION DES COORDONNÉES MODIFIABLES
   ========================================================================== */
function initProfileFields() {
  document.querySelectorAll('[data-field="email"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.email;
    if (el.tagName === 'A') {
      el.setAttribute('href', `mailto:${PROFILE_CONFIG.email}`);
    }
  });

  document.querySelectorAll('[data-field="phone"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.phone;
  });

  document.querySelectorAll('[data-field="location"]').forEach((el) => {
    el.textContent = PROFILE_CONFIG.location;
  });
}

/* ==========================================================================
   2. GESTION DU THÈME DARK / LIGHT (AVEC LOCALSTORAGE)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const savedTheme = localStorage.getItem('portfolio-theme');
  const initialTheme = savedTheme || 'dark';

  applyTheme(initialTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(theme === 'light'));
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#09090B' : '#FAFAFA');
    }
  }
}

/* ==========================================================================
   3. NAVBAR DYNAMIQUE, BARRE DE PROGRESSION & BOUTON RETOUR EN HAUT
   ========================================================================== */
function initScrollBehaviors() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Arrière-plan flouté sur la navbar au défilement
    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 24);
    }

    // Barre de progression en haut de l'écran
    if (progressBar && docHeight > 0) {
      const progress = Math.min((scrollY / docHeight) * 100, 100);
      progressBar.style.width = `${progress}%`;
    }

    // Affichage du bouton flottant retour en haut
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 420);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }
}

/* ==========================================================================
   4. MENU MOBILE (HAMBURGER) & ACCESSIBILITÉ CLAVIER
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (!hamburger || !navMenu) return;

  const navLinks = navMenu.querySelectorAll('a');

  function closeMenu() {
    hamburger.classList.remove('is-active');
    navMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Ouvrir le menu de navigation');
    document.body.style.overflow = '';
  }

  function openMenu() {
    hamburger.classList.add('is-active');
    navMenu.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Fermer le menu de navigation');
    document.body.style.overflow = 'hidden';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('is-open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Fermer le menu après clic sur un lien
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Fermer le menu avec la touche Échap
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Fermer en cliquant en dehors du tiroir
  document.addEventListener('click', (event) => {
    if (
      navMenu.classList.contains('is-open') &&
      !navMenu.contains(event.target) &&
      !hamburger.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   5. LIEN ACTIF DE LA NAVBAR SELON LA SECTION VISIBLE
   ========================================================================== */
function initActiveNavObserver() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   6. ANIMATION SUBTILE DU TITRE HERO (TYPING EFFECT)
   ========================================================================== */
function initTypedRole() {
  const target = document.getElementById('typed-role');
  if (!target || prefersReducedMotion) return;

  const roles = [
    'Étudiant en Informatique de Gestion | Développeur Web',
    'Développeur Full-Stack Web & Logiciel',
    'React.js · Node.js · Spring Boot · .NET',
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 28 : 52;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 2600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 420;
    }

    window.setTimeout(tick, delay);
  }

  window.setTimeout(tick, 2800);
}

/* ==========================================================================
   7. SCROLL REVEAL (APPARITION PROGRESSIVE DES SECTIONS)
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   8. FILTRAGE DES PROJETS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
}

/* ==========================================================================
   9. COPIE DE L'ADRESSE E-MAIL EN UN CLIC & TOAST
   ========================================================================== */
let toastTimeout = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function initCopyEmail() {
  const copyBtns = document.querySelectorAll('[data-copy-email]');
  if (!copyBtns.length || !navigator.clipboard) return;

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PROFILE_CONFIG.email);
        btn.classList.add('is-copied');
        showToast(`E-mail copié : ${PROFILE_CONFIG.email}`);

        window.setTimeout(() => {
          btn.classList.remove('is-copied');
        }, 2000);
      } catch {
        showToast('Impossible de copier automatiquement.');
      }
    });
  });
}

/* ==========================================================================
   10. VALIDATION DU FORMULAIRE DE CONTACT (HONNÊTE, SANS FAUX ENVOI)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  const fields = {
    name: {
      input: form.querySelector('#name'),
      error: form.querySelector('#name-error'),
      validate: (value) => {
        if (!value.trim()) return 'Veuillez renseigner votre nom complet.';
        if (value.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
        return '';
      },
    },
    email: {
      input: form.querySelector('#email'),
      error: form.querySelector('#email-error'),
      validate: (value) => {
        if (!value.trim()) return 'Veuillez renseigner votre adresse e-mail.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(value.trim())) return 'Veuillez saisir une adresse e-mail valide.';
        return '';
      },
    },
    subject: {
      input: form.querySelector('#subject'),
      error: form.querySelector('#subject-error'),
      validate: (value) => {
        if (!value.trim()) return 'Veuillez indiquer un sujet.';
        if (value.trim().length < 3) return 'Le sujet doit contenir au moins 3 caractères.';
        return '';
      },
    },
    message: {
      input: form.querySelector('#message'),
      error: form.querySelector('#message-error'),
      validate: (value) => {
        if (!value.trim()) return 'Veuillez écrire votre message.';
        if (value.trim().length < 10) return 'Votre message doit contenir au moins 10 caractères.';
        return '';
      },
    },
  };

  function validateField(key) {
    const field = fields[key];
    const errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.input.classList.toggle('is-invalid', Boolean(errorMessage));
    field.input.setAttribute('aria-invalid', String(Boolean(errorMessage)));
    return !errorMessage;
  }

  // Validation dynamique lors de la saisie après une erreur
  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('input', () => {
      if (fields[key].input.classList.contains('is-invalid')) {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const keys = Object.keys(fields);
    let isFormValid = true;
    let firstInvalidInput = null;

    keys.forEach((key) => {
      const valid = validateField(key);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidInput) firstInvalidInput = fields[key].input;
      }
    });

    if (!isFormValid) {
      feedback.hidden = false;
      feedback.className = 'form-feedback form-feedback--error';
      feedback.textContent = 'Veuillez corriger les champs signalés en rouge avant de continuer.';
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    // Formulaire valide : aucun service d'envoi backend (Formspree, EmailJS, API) n'est encore configuré.
    // On informe clairement l'utilisateur et on lui propose d'ouvrir son client mail pré-rempli.
    const name = fields.name.input.value.trim();
    const senderEmail = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Nom : ${name}\nE-mail : ${senderEmail}\n\nMessage :\n${message}`
    );
    const mailtoHref = `mailto:${PROFILE_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    feedback.hidden = false;
    feedback.className = 'form-feedback form-feedback--info';
    feedback.innerHTML = '';

    const infoParagraph = document.createElement('p');
    infoParagraph.textContent =
      "Votre message a bien été validé. Ce portfolio étant statique (aucun service d'envoi serveur configuré), l'envoi automatique n'est pas encore activé.";

    const mailtoLink = document.createElement('a');
    mailtoLink.href = mailtoHref;
    mailtoLink.className = 'form-feedback__mailto';
    mailtoLink.textContent = 'Ouvrir dans mon application e-mail avec ce message pré-rempli →';

    feedback.appendChild(infoParagraph);
    feedback.appendChild(mailtoLink);
  });
}

/* ==========================================================================
   11. HORLOGE LOCALE SFAX (BENTO GRID)
   ========================================================================== */
function initLocalClock() {
  const clockEl = document.getElementById('local-time');
  if (!clockEl) return;

  function updateClock() {
    try {
      const formatter = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Africa/Tunis',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      clockEl.textContent = formatter.format(new Date());
    } catch {
      clockEl.textContent = new Date().toLocaleTimeString('fr-FR');
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);
}

/* ==========================================================================
   12. EFFET SPOTLIGHT SUBTIL SUR LES CARTES (SANS CERCLE DE SOURIS)
   ========================================================================== */
function initCardSpotlights() {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    });
  });
}

/* ==========================================================================
   13. MODALE ÉTUDE DE CAS (INTERACTIVE CASE STUDIES)
   ========================================================================== */
const CASE_STUDIES = {
  'sous-traitance': {
    badge: 'Application Web Full-Stack · Stack MERN',
    title: 'Gestion de sous-traitance',
    problem:
      "Centraliser le suivi des fournisseurs et des fiches de sous-traitance afin de réduire les erreurs manuelles, améliorer la traçabilité des opérations et offrir une visibilité claire sur l'état d'avancement.",
    architecture:
      "Architecture découplée : Front-End SPA en React.js communiquant avec une API REST Node.js / Express.js et une base de données orientée documents MongoDB pour gérer des fiches évolutives.",
    features: [
      'Gestion complète des fournisseurs et des fiches de sous-traitance (CRUD).',
      'Suivi structuré des opérations associées et des statuts de traitement.',
      'Interface réactive orientée productivité avec recherche et filtrage.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Firas487-cmd',
  },
  stages: {
    badge: 'Projet Académique DevTec · Java / React',
    title: 'Gestion des stages',
    problem:
      "Fluidifier l'ensemble du cycle de vie d'un stage universitaire — de la candidature jusqu'à la convention — en coordonnant plusieurs profils utilisateurs (étudiants, encadrants, administration).",
    architecture:
      "Back-End structuré en couches avec Java & Spring Boot exposant des endpoints REST sécurisés, couplé à une interface React.js et une base relationnelle MySQL garantissant l'intégrité des données.",
    features: [
      'Gestion des candidatures, des affectations et des conventions de stage.',
      'Séparation claire des rôles et des responsabilités des acteurs du système.',
      'Modélisation relationnelle rigoureuse sous MySQL / MySQL Workbench.',
    ],
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    github: 'https://github.com/Firas487-cmd',
  },
  stockflow: {
    badge: 'En développement · Architecture .NET / Angular',
    title: 'StockFlow',
    problem:
      "Concevoir une application moderne de gestion de stock capable de suivre les entrées/sorties d'inventaire et de fournir des indicateurs clairs pour anticiper les ruptures.",
    architecture:
      "Architecture orientée entreprise reposant sur un Back-End C# / .NET, un Front-End modulaire Angular (TypeScript) et une base de données relationnelle MySQL.",
    features: [
      'Suivi des articles, catégories et mouvements de stock (entrées / sorties).',
      "Tableau de bord analytique pour visualiser les niveaux d'inventaire.",
      'Architecture propre pensée pour évoluer vers de nouveaux modules métier.',
    ],
    stack: ['C# / .NET', 'Angular', 'MySQL'],
    github: 'https://github.com/Firas487-cmd',
  },
};

function initProjectCaseStudies() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const badgeEl = document.getElementById('modal-badge');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const footerEl = document.getElementById('modal-footer');
  if (!modal || !bodyEl || !footerEl) return;

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function openCaseStudy(id) {
    const study = CASE_STUDIES[id];
    if (!study) return;

    badgeEl.textContent = study.badge;
    titleEl.textContent = study.title;

    bodyEl.innerHTML = '';

    const sections = [
      { title: 'Objectif & Problématique', text: study.problem },
      { title: 'Architecture & Choix techniques', text: study.architecture },
    ];

    sections.forEach((sec) => {
      const wrap = document.createElement('div');
      const h4 = document.createElement('h4');
      h4.className = 'modal-section__title';
      h4.textContent = sec.title;
      const p = document.createElement('p');
      p.className = 'modal-section__text';
      p.textContent = sec.text;
      wrap.append(h4, p);
      bodyEl.appendChild(wrap);
    });

    const featWrap = document.createElement('div');
    const featTitle = document.createElement('h4');
    featTitle.className = 'modal-section__title';
    featTitle.textContent = 'Fonctionnalités clés';
    const ul = document.createElement('ul');
    ul.className = 'modal-section__list';
    study.features.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    featWrap.append(featTitle, ul);
    bodyEl.appendChild(featWrap);

    const tags = document.createElement('ul');
    tags.className = 'project-card__tags';
    tags.style.marginBottom = '0';
    study.stack.forEach((tech) => {
      const li = document.createElement('li');
      li.textContent = tech;
      tags.appendChild(li);
    });
    bodyEl.appendChild(tags);

    footerEl.innerHTML = '';
    const githubLink = document.createElement('a');
    githubLink.href = study.github;
    githubLink.target = '_blank';
    githubLink.rel = 'noopener noreferrer';
    githubLink.className = 'btn btn--primary btn--sm';
    githubLink.textContent = 'Voir sur GitHub';

    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.className = 'btn btn--outline btn--sm';
    dismissBtn.textContent = 'Fermer';
    dismissBtn.addEventListener('click', closeModal);

    footerEl.append(dismissBtn, githubLink);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  document.querySelectorAll('[data-case-study]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseStudy(btn.dataset.caseStudy));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* ==========================================================================
   14. PALETTE DE COMMANDES RAPIDE (CTRL + K)
   ========================================================================== */
function initCommandPalette() {
  const palette = document.getElementById('cmd-palette');
  const trigger = document.getElementById('cmd-trigger');
  const input = document.getElementById('cmd-input');
  const list = document.getElementById('cmd-list');
  if (!palette || !input || !list) return;

  const commands = [
    { label: 'Aller à Accueil', hint: '#accueil', action: () => (window.location.hash = '#accueil') },
    { label: 'Aller à À propos (Bento)', hint: '#apropos', action: () => (window.location.hash = '#apropos') },
    { label: 'Aller à Compétences', hint: '#competences', action: () => (window.location.hash = '#competences') },
    { label: 'Aller à Projets', hint: '#projets', action: () => (window.location.hash = '#projets') },
    { label: 'Aller à Expérience & Formation', hint: '#experience', action: () => (window.location.hash = '#experience') },
    { label: 'Aller à Contact', hint: '#contact', action: () => (window.location.hash = '#contact') },
    {
      label: `Copier l'e-mail (${PROFILE_CONFIG.email})`,
      hint: 'Action',
      action: async () => {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(PROFILE_CONFIG.email);
          showToast(`E-mail copié : ${PROFILE_CONFIG.email}`);
        }
      },
    },
    {
      label: 'Changer le thème (Sombre / Clair)',
      hint: 'Thème',
      action: () => document.getElementById('theme-toggle')?.click(),
    },
    {
      label: 'Télécharger le CV (PDF)',
      hint: 'PDF',
      action: () => {
        const a = document.createElement('a');
        a.href = 'assets/cv/CV-Firas-Hadj-Sassi.pdf';
        a.download = '';
        a.click();
      },
    },
    {
      label: 'Ouvrir GitHub',
      hint: 'Externe',
      action: () => window.open('https://github.com/Firas487-cmd', '_blank', 'noopener,noreferrer'),
    },
    {
      label: 'Ouvrir LinkedIn',
      hint: 'Externe',
      action: () => window.open('https://linkedin.com/in/firas-hadj-sassi', '_blank', 'noopener,noreferrer'),
    },
  ];

  function closePalette() {
    palette.hidden = true;
    document.body.style.overflow = '';
  }

  function renderCommands(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );

    list.innerHTML = '';
    filtered.forEach((cmd) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item';
      btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-item__hint">${cmd.hint}</span>`;
      btn.addEventListener('click', () => {
        closePalette();
        cmd.action();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function openPalette() {
    input.value = '';
    renderCommands('');
    palette.hidden = false;
    document.body.style.overflow = 'hidden';
    input.focus();
  }

  if (trigger) trigger.addEventListener('click', openPalette);

  input.addEventListener('input', () => renderCommands(input.value));

  palette.addEventListener('click', (e) => {
    if (e.target === palette) closePalette();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.hidden) {
        openPalette();
      } else {
        closePalette();
      }
    } else if (e.key === 'Escape' && !palette.hidden) {
      closePalette();
    }
  });
}

/* ==========================================================================
   INITIALISATION GLOBALE
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initProfileFields();
  initThemeToggle();
  initScrollBehaviors();
  initMobileMenu();
  initActiveNavObserver();
  initTypedRole();
  initScrollReveal();
  initProjectFilters();
  initCopyEmail();
  initContactForm();
  initLocalClock();
  initCardSpotlights();
  initProjectCaseStudies();
  initCommandPalette();
});
