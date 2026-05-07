/**
 * painting-funnel — funnel.js
 * Core quiz engine. Do not edit unless modifying behavior.
 * All content/settings live in config.js.
 */

(function () {
  'use strict';

  // Guard: CONFIG must be loaded first
  if (typeof CONFIG === 'undefined') {
    console.error('[Funnel] CONFIG not found. Make sure config.js is loaded before funnel.js.');
    return;
  }

  const cfg = CONFIG;
  let currentStep = 0;
  let answers = {};

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    applyCSSVars();
    applyHero();
    buildQuizSteps();
    applyThankYou();
    document.title = cfg.businessName + ' — Get Your Free Quote';
  }

  /* ---- Inject CSS custom properties from config ---- */
  function applyCSSVars() {
    const r = document.documentElement.style;
    const c = cfg.colors;
    r.setProperty('--color-primary',      c.primary);
    r.setProperty('--color-primary-dark', c.primaryDark);
    r.setProperty('--color-accent',       c.accent);
    r.setProperty('--color-bg',           c.bg);
    r.setProperty('--color-card',         c.card);
    r.setProperty('--color-text',         c.text);
    r.setProperty('--color-muted',        c.muted);
    r.setProperty('--color-border',       c.border);
  }

  /* ---- Populate hero screen ---- */
  function applyHero() {
    const h = cfg.hero;

    // Logo
    const logoContainer = document.getElementById('logo-container');
    if (cfg.logoUrl) {
      logoContainer.innerHTML = `<img src="${esc(cfg.logoUrl)}" alt="${esc(cfg.businessName)} logo">`;
    } else {
      logoContainer.textContent = '🎨';
    }
    document.getElementById('hero-logo-text').textContent = cfg.businessName;

    // Badge
    document.getElementById('hero-badge-text').textContent = h.badge;

    // Headline
    document.getElementById('hero-headline-el').innerHTML =
      `${esc(h.headline)} <span>${esc(h.headlineHighlight)}</span>`;

    // Sub
    document.getElementById('hero-sub-el').textContent = h.sub;

    // Image
    document.getElementById('hero-img-el').src = h.image;
    document.getElementById('hero-img-el').alt = cfg.businessName + ' painters at work';

    // Trust badges
    const tb = document.getElementById('trust-badges-el');
    tb.innerHTML = '';
    h.trustBadges.forEach(b => {
      const div = document.createElement('div');
      div.className = 'trust-badge';
      div.textContent = b;
      tb.appendChild(div);
    });

    // CTA button
    document.getElementById('hero-cta-btn').innerHTML =
      `${esc(h.ctaText)} <span class="btn-arrow">→</span>`;

    // Disclaimer
    document.getElementById('hero-disclaimer').textContent = h.disclaimer;
  }

  /* ---- Build quiz step HTML ---- */
  function buildQuizSteps() {
    const container = document.getElementById('quiz-steps-container');
    container.innerHTML = '';

    cfg.quiz.forEach((step, idx) => {
      const div = document.createElement('div');
      div.className = 'quiz-step' + (idx === 0 ? ' active' : '');
      div.id = `step-${idx}`;

      if (step.type === 'contact') {
        div.innerHTML = `
          <span class="step-emoji">${step.emoji}</span>
          <div class="step-question">${esc(step.question)}</div>
          <div class="step-hint">${esc(step.hint)}</div>
          <div class="input-group">
            <div class="input-wrap">
              <div class="input-label">Full Name *</div>
              <input class="input-field" id="field-name" type="text"
                placeholder="John Smith" autocomplete="name">
            </div>
            <div class="input-wrap">
              <div class="input-label">Phone Number *</div>
              <input class="input-field" id="field-phone" type="tel"
                placeholder="+1 (555) 000-0000" autocomplete="tel">
            </div>
            <div class="input-wrap">
              <div class="input-label">Email Address *</div>
              <input class="input-field" id="field-email" type="email"
                placeholder="john@example.com" autocomplete="email">
            </div>
            <div class="input-wrap">
              <div class="input-label">ZIP / Post Code</div>
              <input class="input-field" id="field-zip" type="text"
                placeholder="e.g. 90210" inputmode="numeric" maxlength="10">
            </div>
          </div>
          <div class="privacy-note">🔒 Your info is private. We never sell or share your data.</div>
        `;
      } else {
        let optionsHTML = '<div class="options-grid">';
        step.options.forEach((opt, oi) => {
          optionsHTML += `
            <button class="option-card"
              onclick="Funnel.selectOption(${idx}, ${oi}, this)"
              data-value="${esc(opt.label)}">
              <div class="option-icon">${opt.icon}</div>
              <div style="flex:1">
                <div class="option-label">${esc(opt.label)}</div>
                ${opt.sub ? `<div class="option-sub">${esc(opt.sub)}</div>` : ''}
              </div>
              <div class="option-check"></div>
            </button>
          `;
        });
        optionsHTML += '</div>';

        div.innerHTML = `
          <span class="step-emoji">${step.emoji}</span>
          <div class="step-question">${esc(step.question)}</div>
          <div class="step-hint">${esc(step.hint)}</div>
          ${optionsHTML}
        `;
      }

      container.appendChild(div);
    });
  }

  /* ---- Populate thank-you screen ---- */
  function applyThankYou() {
    const ty = cfg.thankYou;
    document.getElementById('ty-headline').textContent = ty.headline;
    document.getElementById('ty-sub').textContent = ty.sub;

    // Next steps list
    const stepsEl = document.getElementById('ty-steps-el');
    stepsEl.innerHTML = '';
    ty.nextSteps.forEach((s, i) => {
      stepsEl.innerHTML += `
        <div class="ty-step">
          <div class="ty-step-num">${i + 1}</div>
          <div>${esc(s)}</div>
        </div>`;
    });

    // Call block
    const p = cfg.phone;
    document.getElementById('ty-call-text').textContent = p.businessHoursText;
    document.getElementById('ty-call-hours').textContent = p.businessHours;

    const callBtn = document.getElementById('ty-call-btn');
    callBtn.href = `tel:${p.tel}`;
    callBtn.innerHTML = `<span class="btn-call-icon">📞</span> Call ${esc(p.display)}`;
  }

  /* ============================================================
     NAVIGATION
     ============================================================ */
  function startQuiz() {
    showScreen('screen-quiz');
    updateProgress();
  }

  function goBack() {
    if (currentStep === 0) {
      showScreen('screen-hero');
    } else {
      getStep(currentStep).classList.remove('active');
      currentStep--;
      getStep(currentStep).classList.add('active');
      updateProgress();
    }
    clearError();
  }

  function nextStep() {
    const step = cfg.quiz[currentStep];

    if (step.type === 'contact') {
      const name  = document.getElementById('field-name').value.trim();
      const phone = document.getElementById('field-phone').value.trim();
      const email = document.getElementById('field-email').value.trim();

      if (!name || !phone || !email) {
        showError('Please fill in your name, phone number, and email.');
        return;
      }
      if (!/\S+@\S+\.\S+/.test(email)) {
        showError('Please enter a valid email address.');
        return;
      }

      answers['name']  = name;
      answers['phone'] = phone;
      answers['email'] = email;
      answers['zip']   = document.getElementById('field-zip').value.trim();

      submitLead();
    } else {
      if (!answers[step.id]) {
        showError('Please make a selection to continue.');
        return;
      }
      clearError();

      getStep(currentStep).classList.remove('active');
      currentStep++;

      if (currentStep >= cfg.quiz.length) {
        submitLead();
        return;
      }

      getStep(currentStep).classList.add('active');
      updateProgress();
      window.scrollTo(0, 0);
    }
  }

  function selectOption(stepIdx, optIdx, el) {
    // Deselect all in this step
    getStep(stepIdx).querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');

    // Save answer
    answers[cfg.quiz[stepIdx].id] = el.dataset.value;
    clearError();

    // Auto-advance
    setTimeout(() => {
      if (currentStep === stepIdx) nextStep();
    }, 280);
  }

  /* ============================================================
     PROGRESS BAR
     ============================================================ */
  function updateProgress() {
    const total = cfg.quiz.length;
    const pct   = Math.round((currentStep / total) * 100);
    document.getElementById('step-label').textContent = `Step ${currentStep + 1} of ${total}`;
    document.getElementById('step-pct').textContent   = `${pct}% Complete`;
    document.getElementById('progress-fill').style.width = pct + '%';
  }

  /* ============================================================
     SUBMISSION
     ============================================================ */
  async function submitLead() {
    showLoader(true);

    const payload = {
      ...answers,
      submitted_at: new Date().toISOString(),
      source:       window.location.href,
      business:     cfg.businessName,
    };

    try {
      await fetch(cfg.webhookUrl, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
        mode:    'no-cors',
      });
    } catch (err) {
      // Non-blocking — show thank-you regardless
      console.warn('[Funnel] Webhook error (non-critical):', err);
    }

    showLoader(false);
    showScreen('screen-thankyou');
    window.scrollTo(0, 0);

    if (cfg.redirectUrl) {
      setTimeout(() => { window.location.href = cfg.redirectUrl; }, 3500);
    }
  }

  /* ============================================================
     HELPERS
     ============================================================ */
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function getStep(idx) { return document.getElementById(`step-${idx}`); }

  function showError(msg) {
    const el = document.getElementById('error-msg');
    el.textContent = msg;
    el.classList.add('show');
  }

  function clearError() {
    document.getElementById('error-msg').classList.remove('show');
  }

  function showLoader(show) {
    document.getElementById('loader').classList.toggle('show', show);
  }

  // Basic HTML escaping to prevent XSS from config values
  function esc(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* ============================================================
     PUBLIC API (called from inline onclick attributes)
     ============================================================ */
  window.Funnel = {
    start:        startQuiz,
    back:         goBack,
    next:         nextStep,
    selectOption: selectOption,
  };

  /* ---- Auto-init on DOM ready ---- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
