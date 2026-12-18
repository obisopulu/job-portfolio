'use strict';

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const { profile, categories, projects, suiteOverview, experience, education, capabilities, certifications, languages } = DATA;

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ══════════════════════════════════════════════════════════
     HYDRATE PROFILE COPY & CHANNELS FROM data.js
  ══════════════════════════════════════════════════════════ */
  function hydrateProfile() {
    document.title = `${profile.name} — ${profile.role} | Portfolio & Experience`;

    document.querySelectorAll('[data-bind]').forEach(el => {
      const key = el.dataset.bind;
      if (key in profile && profile[key]) {
        el.textContent = profile[key];
      }
    });

    document.querySelectorAll('[data-bind-href]').forEach(el => {
      const key = el.dataset.bindHref;
      if (key in profile && profile[key]) {
        el.href = profile[key];
      }
    });

    const emailCta = document.getElementById('contact-email-cta');
    if (emailCta) emailCta.href = `mailto:${profile.email}`;

    const cEmail = document.getElementById('c-email');
    if (cEmail) cEmail.href = `mailto:${profile.email}`;

    const cPhone = document.getElementById('c-phone');
    if (cPhone && profile.phoneHref) cPhone.href = profile.phoneHref;

    const factsPhone = document.getElementById('facts-phone');
    if (factsPhone && profile.phoneHref) factsPhone.href = profile.phoneHref;

    const cGithub = document.getElementById('c-github');
    if (cGithub) cGithub.href = profile.github;

    const cLinkedin = document.getElementById('c-linkedin');
    if (cLinkedin) cLinkedin.href = profile.linkedin;

    const cTwitter = document.getElementById('c-twitter');
    if (cTwitter && profile.twitter) cTwitter.href = profile.twitter;

    const cStudio = document.getElementById('c-studio');
    if (cStudio) cStudio.href = profile.studioUrl;

    const footerBrand = document.getElementById('footer-brand');
    if (footerBrand) {
      footerBrand.textContent = `${profile.name.toUpperCase()} — ${profile.role.toUpperCase()}`;
    }

    const footerYear = document.getElementById('footer-year');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
  }

  /* ══════════════════════════════════════════════════════════
     RESUME / PRINT CV ACTION
  ══════════════════════════════════════════════════════════ */
  function triggerResume() {
    if (profile.resumeUrl) {
      window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.print();
    }
  }

  /* ══════════════════════════════════════════════════════════
     CURATED PROJECTS: FILTERING, SEARCH & RENDERING
  ══════════════════════════════════════════════════════════ */
  let activeFilter = 'all';
  let searchQuery = '';
  let isGridView = true;

  function renderFilterPills() {
    const container = document.getElementById('filter-pills');
    if (!container) return;
    container.innerHTML = '';

    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fpill${cat.key === activeFilter ? ' fpill--on' : ''}`;
      btn.dataset.filter = cat.key;
      btn.setAttribute('aria-pressed', String(cat.key === activeFilter));
      btn.textContent = cat.label;
      btn.addEventListener('click', () => setFilter(cat.key));
      container.appendChild(btn);
    });
  }

  function setFilter(key) {
    activeFilter = key;
    document.querySelectorAll('#filter-pills .fpill').forEach(btn => {
      const isOn = btn.dataset.filter === key;
      btn.classList.toggle('fpill--on', isOn);
      btn.setAttribute('aria-pressed', String(isOn));
    });
    renderProjects();
  }

  function renderProjects() {
    const listEl = document.getElementById('project-list');
    const countEl = document.getElementById('project-count');
    if (!listEl) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = projects.filter(p => {
      const catMatch = activeFilter === 'all' || p.category === activeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.type} ${p.role} ${p.tagline} ${p.summary} ${(p.tech || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    if (countEl) countEl.textContent = String(filtered.length).padStart(2, '0');
    listEl.classList.toggle('project-list--grid', isGridView);
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'project-empty';
      empty.textContent = '> No selected projects match your filter or search query.';
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach((p, idx) => {
      const li = document.createElement('li');
      li.className = 'project-card';

      const liveHref = p.liveUrl || p.appStore;
      const liveLabel = p.appStore && p.playStore ? 'STORES ↗' : 'LIVE ↗';

      li.innerHTML = `
        <div class="project-card__top">
          <span class="track-num">${String(idx + 1).padStart(2, '0')} <em>/</em> ${esc(p.catalog)}</span>
          ${p.icon ? `<img src="${esc(p.icon)}" alt="" class="track-icon--svg" width="20" height="20" loading="lazy" />` : ''}
        </div>

        <div class="project-card__body">
          <h3 class="track-title">${esc(p.name)}</h3>
          <div class="track-meta">
            <span>[${esc(p.type)}]</span>
            <span class="track-role">${esc(p.role)} · ${esc(p.year)}</span>
          </div>
          <p class="track-desc">${esc(p.tagline)}</p>
          <div class="track-stack">
            ${(p.tech || []).map(t => `<span class="track-tech">${esc(t)}</span>`).join('')}
          </div>
        </div>

        <div class="project-card__footer">
          <button type="button" class="card-btn card-btn--details" data-open-project="${esc(p.id)}" aria-label="View case study for ${esc(p.name)}">
            CASE STUDY
          </button>
          <div class="card-links">
            ${p.repoUrl ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn--repo" aria-label="View source code for ${esc(p.name)}">CODE ↗</a>` : ''}
            ${liveHref ? `<a href="${esc(liveHref)}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn--live" aria-label="Open live demo for ${esc(p.name)}">${liveLabel}</a>` : ''}
          </div>
        </div>
      `;

      listEl.appendChild(li);
    });
  }

  /* ══════════════════════════════════════════════════════════
     FULL 76+ SUITE CALLOUT
  ══════════════════════════════════════════════════════════ */
  function renderSuiteOverview() {
    const descEl = document.getElementById('suite-desc');
    const ctaEl = document.getElementById('suite-cta');
    const catsEl = document.getElementById('suite-cats');

    if (descEl && suiteOverview.description) descEl.textContent = suiteOverview.description;
    if (ctaEl && suiteOverview.studioUrl) ctaEl.href = suiteOverview.studioUrl;

    if (catsEl && Array.isArray(suiteOverview.categories)) {
      catsEl.innerHTML = suiteOverview.categories
        .map(c => `
          <li class="suite-cat">
            <span class="suite-cat__name">${esc(c.name)}</span>
            <span class="suite-cat__count">${esc(c.count)}</span>
          </li>
        `)
        .join('');
    }
  }

  /* ══════════════════════════════════════════════════════════
     EXPERIENCE, EDUCATION & CAPABILITIES
  ══════════════════════════════════════════════════════════ */
  function renderCareer() {
    const capEl = document.getElementById('capabilities-list');
    if (capEl && Array.isArray(capabilities)) {
      capEl.innerHTML = capabilities
        .map(g => `
          <div class="cap-group">
            <h3 class="cap-group__title">${esc(g.group)}</h3>
            <div class="cap-group__tags">
              ${g.items.map(item => `<span class="track-tech">${esc(item)}</span>`).join('')}
            </div>
          </div>
        `)
        .join('');
    }

    const credEl = document.getElementById('credentials-list');
    if (credEl) {
      const rows = [];
      if (Array.isArray(certifications) && certifications.length) {
        rows.push(`
          <div class="facts-list__row">
            <dt>Certification</dt>
            ${certifications.map(c => `<dd>${esc(c.title)} (${esc(c.year)})</dd>`).join('')}
          </div>
        `);
      }
      if (Array.isArray(languages) && languages.length) {
        rows.push(`
          <div class="facts-list__row">
            <dt>Languages</dt>
            <dd>${languages.map(l => `${esc(l.name)} — ${esc(l.level)}`).join(' · ')}</dd>
          </div>
        `);
      }
      credEl.innerHTML = rows.join('');
    }

    const expEl = document.getElementById('experience-list');
    if (expEl && Array.isArray(experience)) {
      expEl.innerHTML = experience
        .map(item => `
          <li class="timeline-item">
            <div class="timeline-item__head">
              <h4 class="timeline-item__role">${esc(item.role)}</h4>
              <span class="timeline-item__period">${esc(item.period)}</span>
            </div>
            <p class="timeline-item__org">${esc(item.company)} · ${esc(item.location)}</p>
            ${item.summary ? `<p class="timeline-item__summary">${esc(item.summary)}</p>` : ''}
            ${Array.isArray(item.bullets) && item.bullets.length ? `
              <ul class="timeline-item__bullets">
                ${item.bullets.map(b => `<li>${esc(b)}</li>`).join('')}
              </ul>
            ` : ''}
            ${Array.isArray(item.tech) && item.tech.length ? `
              <div class="track-stack">
                ${item.tech.map(t => `<span class="track-tech">${esc(t)}</span>`).join('')}
              </div>
            ` : ''}
          </li>
        `)
        .join('');
    }

    const eduEl = document.getElementById('education-list');
    if (eduEl && Array.isArray(education)) {
      eduEl.innerHTML = education
        .map(item => `
          <li class="timeline-item">
            <div class="timeline-item__head">
              <h4 class="timeline-item__role">${esc(item.degree)}</h4>
              <span class="timeline-item__period">${esc(item.period)}</span>
            </div>
            <p class="timeline-item__org">${esc(item.institution)}</p>
            ${item.details ? `<p class="timeline-item__summary">${esc(item.details)}</p>` : ''}
          </li>
        `)
        .join('');
    }
  }

  /* ══════════════════════════════════════════════════════════
     NATIVE <dialog> MODAL + CROSS-BROWSER TOP-LAYER EXIT FALLBACK
  ══════════════════════════════════════════════════════════ */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeDialogSmoothly(dialog) {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map(a => a.finished)),
          new Promise(r => setTimeout(r, 400))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    const dialog = document.getElementById('project-dialog');
    if (!project || !dialog) return;

    const catEl = document.getElementById('modal-cat');
    const contentEl = document.getElementById('modal-content');

    catEl.textContent = `${project.catalog} // ${project.type}`;

    const actionButtons = [];
    if (project.appStore && project.playStore) {
      actionButtons.push(`
        <a href="${esc(project.appStore)}" target="_blank" rel="noopener noreferrer" class="modal__btn modal__btn--primary">
          APP STORE ↗
        </a>
        <a href="${esc(project.playStore)}" target="_blank" rel="noopener noreferrer" class="modal__btn modal__btn--primary">
          GOOGLE PLAY ↗
        </a>
      `);
    } else if (project.liveUrl) {
      actionButtons.push(`
        <a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="modal__btn modal__btn--primary">
          OPEN LIVE DEMO ↗
        </a>
      `);
    }

    if (project.repoUrl) {
      actionButtons.push(`
        <a href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="modal__btn modal__btn--ghost">
          VIEW SOURCE ON GITHUB ↗
        </a>
      `);
    }

    contentEl.innerHTML = `
      <h1 class="modal__title" id="modal-title">${esc(project.name)}</h1>
      <p class="modal__type">${esc(project.role)} — ${esc(project.year)}</p>
      <p class="modal__desc">${esc(project.summary)}</p>

      ${Array.isArray(project.highlights) && project.highlights.length ? `
        <p class="modal__section-label">Key Engineering Highlights</p>
        <ul class="modal__highlights">
          ${project.highlights.map(h => `<li>${esc(h)}</li>`).join('')}
        </ul>
      ` : ''}

      <div class="modal__stack">
        ${(project.tech || []).map(t => `<span class="track-tech">${esc(t)}</span>`).join('')}
      </div>

      <div class="modal__actions">
        ${actionButtons.join('')}
      </div>

      <div class="modal__meta">
        <span>STATUS: ${esc(project.status)}</span>
        <span>${project.repoUrl ? 'PUBLIC REPO LINKED' : 'LIVE PRODUCTION RELEASE'}</span>
      </div>
    `;

    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  /* ══════════════════════════════════════════════════════════
     INIT EVENT LISTENERS
  ══════════════════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateProfile();
    renderFilterPills();
    renderProjects();
    renderSuiteOverview();
    renderCareer();

    // Delegated project modal openers (both lookbook tiles and project cards)
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-project]');
      if (btn) {
        openProjectModal(btn.dataset.openProject);
      }
    });

    // Jump-to-filter lookbook tile
    document.querySelectorAll('[data-jump-filter]').forEach(link => {
      link.addEventListener('click', () => {
        setFilter(link.dataset.jumpFilter);
      });
    });

    // Live search + '/' shortcut
    const searchInput = document.getElementById('project-search');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        renderProjects();
      });
      document.addEventListener('keydown', e => {
        if (
          e.key === '/' &&
          document.activeElement !== searchInput &&
          !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)
        ) {
          e.preventDefault();
          searchInput.focus();
        }
      });
    }

    // Grid/List toggle
    const viewToggle = document.getElementById('view-toggle');
    if (viewToggle) {
      viewToggle.addEventListener('click', () => {
        isGridView = !isGridView;
        viewToggle.setAttribute('aria-pressed', String(isGridView));
        renderProjects();
        viewToggle.innerHTML = isGridView
          ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
            </svg>`
          : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>`;
      });
    }

    // Resume / Print triggers
    ['nav-resume-btn', 'print-cv-btn', 'c-resume'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', triggerResume);
    });

    // Copy email button
    const copyBtn = document.getElementById('copy-email-btn');
    const copyStatus = document.getElementById('copy-status');
    if (copyBtn && copyStatus) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          copyStatus.textContent = 'Email copied to clipboard.';
        } catch {
          copyStatus.textContent = profile.email;
        }
        setTimeout(() => {
          copyStatus.textContent = '';
        }, 3000);
      });
    }

    // Dialog close handling: smooth exit + Safari closedby="any" fallback
    const dialog = document.getElementById('project-dialog');
    if (dialog) {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });

      dialog.addEventListener('cancel', e => {
        if (!supportsTopLayerExit()) {
          e.preventDefault();
          closeDialogSmoothly(dialog);
        }
      });

      const closeForm = dialog.querySelector('form[method="dialog"]');
      if (closeForm) {
        closeForm.addEventListener('submit', e => {
          if (!supportsTopLayerExit()) {
            e.preventDefault();
            closeDialogSmoothly(dialog);
          }
        });
      }

      if (!('closedBy' in HTMLDialogElement.prototype)) {
        const outside = (e, d) => {
          const r = d.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', e => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', e => {
          if (pressedOutside && outside(e, dialog)) closeDialogSmoothly(dialog);
        });
      }
    }
  });
})();
