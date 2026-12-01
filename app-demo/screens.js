/* BTDT Native iOS Clone — Screens & Navigation */
(function (global) {
  const { KitPhaseList, UniversityCatalog, store } = global.BTDTBackend;

  // Translation helper (hooks into translations.js if loaded)
  function t(key, fallback) {
    const lang = localStorage.getItem('btdt_user_lang') || localStorage.getItem('btdt_lang') || 'en';
    const dict = (global.BTDT_APP_I18N && global.BTDT_APP_I18N[lang]) || {};
    return dict[key] || fallback;
  }

  // Inline SVG SF Symbols
  const ICONS = {
    'house.fill': '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>',
    'person.2.fill': '<path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>',
    'bubble.left.and.bubble.right.fill': '<path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>',
    'briefcase.fill': '<path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>',
    'calendar': '<path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>',
    'checkmark': '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
    'envelope': '<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
    'lock': '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>',
    'eye': '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',
    'eye.slash': '<path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27z"/>',
    'arrow.right': '<path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>',
    'arrow.left': '<path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>',
    'chevron.left': '<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>',
    'chevron.right': '<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',
    'airplane': '<path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>',
    'shield.checkered': '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
    'eurosign.circle.fill': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3 14.5c-1.45 0-2.7-.64-3.44-1.64H9.5v-1.2h1.49c-.05-.21-.09-.43-.09-.66s.04-.45.09-.66H9.5v-1.2h2.06c.74-1 1.99-1.64 3.44-1.64.88 0 1.68.26 2.34.7l-.78 1.24c-.45-.3-.98-.48-1.56-.48-.88 0-1.64.42-2.06 1.14H15v1.2h-2.36c-.04.21-.06.43-.06.66s.02.45.06.66H15v1.2h-2.06c.42.72 1.18 1.14 2.06 1.14.58 0 1.11-.18 1.56-.48l.78 1.24c-.66.44-1.46.7-2.34.7z"/>',
    'checkmark.circle.fill': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>',
    'circle': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>',
    'plus.circle.fill': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>',
    'arrow.up.circle.fill': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-4H8l4-4 4 4h-3v4z"/>',
    'bell.fill': '<path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>',
    'tray.full.fill': '<path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2zm0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19v10z"/>',
    'person.crop.circle.fill': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>',
    'sparkles': '<path d="M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5z"/>',
    'camera.viewfinder': '<path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>',
    'checkmark.seal.fill': '<path d="M12 1l3.09 2.26L18.8 3l.74 3.74L23 8.8l-1.26 3.55L23 15.9l-3.46 2.06-.74 3.74-3.71-.26L12 23l-3.09-2.26L5.2 21l-.74-3.74L1 15.9l1.26-3.55L1 8.8l3.46-2.06.74-3.74 3.71.26L12 1zm-1.5 15.5l6-6-1.4-1.4-4.6 4.6-2.1-2.1-1.4 1.4 3.5 3.5z"/>',
    'square.and.arrow.up': '<path d="M16 5l-1.42 1.42-1.59-1.59V16h-1.98V4.83L9.42 6.42 8 5l4-4 4 4zm4 5v11c0 1.1-.9 2-2 2H6c-1.11 0-2-.9-2-2V10c0-1.11.89-2 2-2h3v2H6v11h12V10h-3V8h3c1.1 0 2 .89 2 2z"/>',
    'clock': '<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>',
    'doc.text.magnifyingglass': '<path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>',
    'bag.fill': '<path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2z"/>',
    'airplane.arrival': '<path d="M2.5 19h19v2h-19v-2zm7.18-5.73l4.35 1.16 5.31 1.42c.8.21 1.62-.26 1.84-1.06.21-.8-.26-1.62-1.06-1.84l-5.31-1.42-2.76-9.02L10.12 2v8.28L5.15 8.95l-.93-2.32-1.45-.39v5.17l6.91 1.86z"/>',
    'building.columns.fill': '<path d="M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z"/>'
  };

  function svgIcon(name, size = 16, color = 'currentColor') {
    const path = ICONS[name] || ICONS['circle'];
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" style="flex-shrink:0;display:inline-block;vertical-align:middle;">${path}</svg>`;
  }

  function logoMark(size = 20) {
    const w = Math.round(size * 1.25);
    const r = Math.round(size * 0.24);
    const dot = Math.round(size * 0.22);
    return `<span class="logo-mark" style="width:${w}px;height:${size}px;border-radius:${r}px;">
      ${svgIcon('checkmark', Math.round(size * 0.55), '#141213')}
      <span style="width:${dot}px;height:${dot}px;border-radius:50%;background:#ff5a2e;display:inline-block;"></span>
    </span>`;
  }

  function altiqBg() {
    return `<div class="altiq-bg">
      <img class="altiq-mountain far" src="./app-demo/assets/mountain-far.png" alt="" />
      <img class="altiq-mountain mid" src="./app-demo/assets/mountain-mid.png" alt="" />
      <img class="altiq-mountain fg" src="./app-demo/assets/mountain-fg.png" alt="" />
      <div class="altiq-glow"></div>
      <div class="altiq-overlay"></div>
    </div>`;
  }

  function statusBar() {
    return `<div class="ios-status-bar">
      <span>9:41</span>
      <div class="ios-status-icons">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="#fff"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
        <svg width="15" height="11" viewBox="0 0 24 18" fill="#fff"><path d="M12 14.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-4.24-3.17l1.41 1.41a4 4 0 0 1 5.66 0l1.41-1.41a6 6 0 0 0-8.48 0zm-4.24-4.24l1.41 1.41a10 10 0 0 1 14.14 0l1.41-1.41a12 12 0 0 0-16.96 0z"/></svg>
        <svg width="24" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="#fff" stroke-opacity="0.45"/><rect x="2" y="2" width="18" height="8" rx="1.5" fill="#fff"/><path d="M23 4v4a1.5 1.5 0 0 0 0-4z" fill="#fff" fill-opacity="0.45"/></svg>
      </div>
    </div>`;
  }

  // Local UI state (ephemeral, not persisted)
  const ui = {
    showSplash: !store.state.isSignedIn,
    authMode: 'signIn',
    authError: null,
    oauthProvider: null,
    peerFilter: 'All',
    selectedMentor: null,
    bookingMentor: null,
    bookingTier: '1-on-1 Video Call (€25)',
    bookingSlot: '',
    activeThreadId: null,
    activeThreadIsMentor: false,
    showSafetyPopup: false,
    blockedWarning: null,
    activeKitPhase: null,
    showProfileSheet: false,
    mentorReqFilter: 'All',
    showNotifications: false,
    showChecklistSheet: false,
    showSessionsBreakdown: false,
    showAuraReviews: false,
    showAvailabilitySheet: false,
    isEditingAbout: false,
    isEditingOrigin: false,
    isEditingLanguages: false,
    toast: null
  };

  function showToast(msg) {
    ui.toast = msg;
    render();
    setTimeout(() => { ui.toast = null; render(); }, 2200);
  }

  // Root Render
  let rootEl = null;

  function render() {
    if (!rootEl) return;
    const s = store.state;
    let content = '';

    if (!s.isSignedIn) {
      content = renderAuthView();
    } else if (!s.userRole) {
      content = renderRoleGateView();
    } else if (s.userRole === 'mentor' && !s.mentorVerified) {
      content = renderMentorVerifyView();
    } else if (s.userRole === 'mentor') {
      content = renderMentorShell();
    } else if (!s.studentOnboarded) {
      content = renderStudentOnboarding(false);
    } else {
      content = renderStudentShell();
    }

    const splashHtml = ui.showSplash ? renderSplashView() : '';
    const toastHtml = ui.toast ? `<div style="position:absolute;top:64px;left:50%;transform:translateX(-50%);z-index:70;background:#1c1c1e;border:1px solid rgba(255,90,46,0.5);color:#fff;padding:8px 14px;border-radius:9999px;font-size:12px;font-weight:600;box-shadow:0 8px 20px rgba(0,0,0,0.45);white-space:nowrap;">${ui.toast}</div>` : '';

    rootEl.innerHTML = `
      ${altiqBg()}
      <div class="app-viewport" style="height:100%;padding-top:54px;">${content}</div>
      ${splashHtml}
      ${toastHtml}
    `;
    bindEvents();
  }

  function renderSplashView() {
    return `<div id="btdtSplash" style="position:absolute;inset:0;z-index:45;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 28px;text-align:center;cursor:pointer;">
      ${altiqBg()}
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="width:88px;height:88px;border-radius:24px;background:#000;border:1px solid rgba(255,255,255,0.22);box-shadow:0 8px 24px rgba(255,90,46,0.45);display:flex;align-items:center;justify-content:center;">
          ${logoMark(36)}
        </div>
        <div style="font-family:var(--font-mono);font-size:11px;font-weight:700;letter-spacing:1.4px;color:var(--crimzon);">30+ GLOBAL CAMPUSES · 840+ VERIFIED PEERS</div>
        <div style="font-size:22px;font-weight:700;line-height:1.25;">${t('app.splash.title', 'Find your student buddy before you move abroad.')}</div>
        <div style="font-size:15px;color:rgba(255,255,255,0.72);line-height:1.35;">${t('app.splash.subtitle', 'Real seniors from your home country already at campus.')}</div>
      </div>
    </div>`;
  }

  function renderAuthView() {
    const isSignIn = ui.authMode === 'signIn';
    return `<div class="scroll-area" style="padding:8px 22px 32px;">
      <div style="display:flex;align-items:center;justify-content:space-between;height:36px;margin-bottom:16px;">
        ${!isSignIn ? `<button id="authBackBtn" style="width:36px;height:36px;border-radius:50%;background:rgba(28,28,30,0.9);border:0.8px solid rgba(255,255,255,0.1);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;">${svgIcon('arrow.left', 16, '#fff')}</button>` : logoMark(20)}
        <span style="font-size:15px;font-weight:600;color:rgba(255,255,255,0.85);">${isSignIn ? t('app.auth.login', 'Log in') : t('app.auth.signup', 'Sign up')}</span>
        <span style="width:36px;"></span>
      </div>

      ${isSignIn ? `
        <div style="display:flex;flex-direction:column;align-items:center;margin-bottom:20px;">
          <div style="width:58px;height:58px;border-radius:20px;background:rgba(0,0,0,0.85);border:1px solid rgba(255,90,46,0.4);display:flex;align-items:center;justify-content:center;box-shadow:0 0 28px rgba(255,90,46,0.28);margin-bottom:14px;">
            ${logoMark(24)}
          </div>
          <div style="font-family:var(--font-rounded);font-size:28px;font-weight:700;margin-bottom:6px;">${t('app.auth.welcome', 'Welcome back!')}</div>
          <div style="font-size:14px;color:rgba(255,255,255,0.6);text-align:center;">${t('app.auth.welcomeSub', 'Log in and pick up your move right where you left off.')}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
          <div class="capsule-input">${svgIcon('envelope', 16, 'rgba(255,255,255,0.55)')}<input id="authEmail" type="email" placeholder="Email address" /></div>
          <div class="capsule-input">${svgIcon('lock', 16, 'rgba(255,255,255,0.55)')}<input id="authPassword" type="password" placeholder="Password" /></div>
        </div>
      ` : `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="font-family:var(--font-rounded);font-size:28px;font-weight:700;margin-bottom:6px;">Create account</div>
          <div style="font-size:14px;color:rgba(255,255,255,0.6);">Connect with verified seniors from home already at campus.</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:11px;margin-bottom:16px;">
          <div style="display:flex;gap:10px;">
            <div class="capsule-input" style="flex:1;padding:12px 14px;">${svgIcon('person', 15, 'rgba(255,255,255,0.55)')}<input id="authFirst" placeholder="First name" /></div>
            <div class="capsule-input" style="flex:1;padding:12px 14px;"><input id="authLast" placeholder="Last name" /></div>
          </div>
          <div class="capsule-input">${svgIcon('envelope', 16, 'rgba(255,255,255,0.55)')}<input id="authEmail" type="email" placeholder="Email address" /></div>
          <div class="capsule-input">${svgIcon('lock', 16, 'rgba(255,255,255,0.55)')}<input id="authPassword" type="password" placeholder="Set password" /></div>
          <div class="capsule-input">${svgIcon('lock', 16, 'rgba(255,255,255,0.55)')}<input id="authConfirm" type="password" placeholder="Confirm password" /></div>
        </div>
      `}

      ${ui.authError ? `<div style="color:var(--red);font-size:12px;font-weight:600;text-align:center;margin-bottom:12px;">${ui.authError}</div>` : ''}

      <button id="authSubmitBtn" class="btn-primary" style="margin-bottom:18px;">
        <span>${isSignIn ? t('app.auth.login', 'Log in') : 'Create account'}</span>
        ${svgIcon('arrow.right', 16, '#fff')}
      </button>

      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
        <div style="flex:1;height:0.8px;background:rgba(255,255,255,0.12);"></div>
        <span style="font-size:11px;color:rgba(255,255,255,0.45);">or continue with</span>
        <div style="flex:1;height:0.8px;background:rgba(255,255,255,0.12);"></div>
      </div>

      <div style="display:flex;gap:10px;margin-bottom:18px;">
        <button id="googleOAuthBtn" class="btn-secondary" style="flex:1;"><span style="color:var(--crimzon);font-weight:700;">G</span> Google</button>
        <button id="appleOAuthBtn" class="btn-secondary" style="flex:1;background:#fff;color:#000;border:none;"> Sign in with Apple</button>
      </div>

      <div style="text-align:center;">
        <button id="toggleAuthMode" style="background:none;border:none;color:rgba(255,255,255,0.7);font-size:12px;cursor:pointer;">
          ${isSignIn ? "Don't have an account? <strong>Sign up</strong>" : "Already have an account? <strong>Log in</strong>"}
        </button>
      </div>
    </div>
    ${ui.oauthProvider ? renderOAuthSheet() : ''}`;
  }

  function renderOAuthSheet() {
    return `<div class="btdt-sheet-backdrop">
      <div class="btdt-sheet-panel medium" style="padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <span style="font-size:18px;font-weight:700;">Sign up with ${ui.oauthProvider}</span>
          <button id="closeOAuthBtn" class="btdt-nav-btn">Cancel</button>
        </div>
        <div style="font-size:14px;color:var(--text-secondary);margin-bottom:14px;">Confirm your account details to continue.</div>
        <input id="oauthName" class="field-input" placeholder="Full Name" style="background:var(--card-surface);padding:13px;border-radius:12px;margin-bottom:12px;" />
        <input id="oauthEmail" class="field-input" type="email" placeholder="${ui.oauthProvider === 'Apple' ? 'name@icloud.com' : 'name@gmail.com'}" style="background:var(--card-surface);padding:13px;border-radius:12px;margin-bottom:16px;" />
        <button id="oauthContinueBtn" class="btn-primary">Continue →</button>
      </div>
    </div>`;
  }

  function renderRoleGateView() {
    const s = store.state;
    return `<div class="scroll-area" style="padding:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
        <div style="display:flex;align-items:center;gap:8px;">${logoMark(20)}<span style="font-size:17px;font-weight:600;">Choose Your Workspace</span></div>
        <button id="signOutBtn" style="background:none;border:none;color:var(--text-secondary);font-size:12px;font-weight:600;cursor:pointer;">Sign Out</button>
      </div>
      <div style="font-size:22px;font-weight:700;margin-bottom:18px;line-height:1.25;">Are you an incoming international student, or a BTDT mentor?</div>
      <button id="pickStudentRole" class="card" style="width:100%;text-align:left;border:1px solid rgba(255,90,46,0.45);margin-bottom:14px;cursor:pointer;color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="pill-badge" style="background:var(--crimzon);color:#fff;">INCOMING STUDENT</span>
          ${svgIcon('arrow.right', 16, '#ff5a2e')}
        </div>
        <div style="font-size:17px;font-weight:600;margin-bottom:4px;">I am moving abroad to study</div>
        <div style="font-size:12px;color:var(--text-secondary);">Match with verified seniors from ${s.homeCountry} at ${s.targetUniversity}.</div>
      </button>
      <button id="pickMentorRole" class="card" style="width:100%;text-align:left;border:1px solid rgba(255,255,255,0.12);cursor:pointer;color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="pill-badge" style="background:rgba(255,255,255,0.12);color:#fff;">MENTOR</span>
          ${svgIcon('arrow.right', 16, 'rgba(255,255,255,0.6)')}
        </div>
        <div style="font-size:17px;font-weight:600;margin-bottom:4px;">Been There, Done That Mentor</div>
        <div style="font-size:12px;color:var(--text-secondary);">Verify your .edu / university email & Student ID to guide incoming students.</div>
      </button>
    </div>`;
  }

  function renderMentorVerifyView() {
    const s = store.state;
    return `<div class="scroll-area" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <button id="verifyBackBtn" class="btdt-nav-btn">← Back</button>
        <span style="font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--crimzon);">MENTOR VERIFICATION</span>
      </div>
      <div style="font-size:22px;font-weight:700;margin-bottom:6px;">Verify your campus status</div>
      <div style="font-size:14px;color:var(--text-secondary);margin-bottom:18px;">Only enrolled seniors and alumni can mentor incoming students on BTDT.</div>
      <div class="card" style="margin-bottom:14px;">
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:6px;">UNIVERSITY EMAIL (.EDU / .DE / .AC)</div>
        <input id="verifyEduEmail" class="field-input" placeholder="e.g. aarav@tum.de" value="${s.mentorEduEmail || 'aarav@tum.de'}" />
      </div>
      <button id="verifyEnterBtn" class="btn-primary">Enter Mentor Studio →</button>
    </div>`;
  }

  function renderStudentOnboarding(isEditing) {
    const s = store.state;
    const initial = (s.userName || 'S').slice(0, 1).toUpperCase();
    return `<div class="scroll-area" style="padding:12px 20px 30px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        ${!isEditing ? `<button id="onboardBackBtn" class="btdt-nav-btn" style="color:rgba(255,255,255,0.75);">${svgIcon('chevron.left', 16)} Back</button>` : '<span></span>'}
        <span class="pill-badge" style="background:rgba(255,90,46,0.18);color:var(--crimzon);">${isEditing ? 'MY PROFILE' : 'ONBOARDING'}</span>
      </div>
      <div class="card" style="margin-bottom:16px;border:0.8px solid rgba(255,255,255,0.1);">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
          <div style="width:56px;height:56px;border-radius:50%;background:rgba(255,90,46,0.22);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:var(--crimzon);">${initial}</div>
          <div>
            <div style="font-size:17px;font-weight:600;">${s.userName || 'Student'}</div>
            <div style="font-size:12px;font-weight:600;color:var(--crimzon);">${s.studentStage}</div>
          </div>
        </div>
        <input id="onboardBio" class="field-input" placeholder="About you (e.g. M.Sc. CS, Fall 2026...)" value="${s.studentBio}" style="font-size:14px;padding-top:8px;border-top:0.5px solid rgba(255,255,255,0.08);" />
      </div>

      <div class="card" style="margin-bottom:16px;border:0.8px solid rgba(255,255,255,0.1);">
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px;">
          <div style="flex:1;">
            <div style="font-family:var(--font-mono);font-size:10px;color:rgba(255,255,255,0.5);margin-bottom:4px;">FROM</div>
            <select id="onboardHome" style="width:100%;height:38px;background:rgba(255,255,255,0.06);color:#fff;border:none;border-radius:10px;padding:0 10px;font-size:14px;">
              ${['India', 'Hong Kong', 'China', 'Vietnam', 'Brazil', 'Turkey', 'Nigeria'].map(c => `<option value="${c}" ${s.homeCountry === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <span style="padding-top:16px;">${svgIcon('arrow.right', 14, '#ff5a2e')}</span>
          <div style="flex:1;">
            <div style="font-family:var(--font-mono);font-size:10px;color:rgba(255,255,255,0.5);margin-bottom:4px;">PLANNING TO GO</div>
            <select id="onboardTargetCountry" style="width:100%;height:38px;background:rgba(255,255,255,0.06);color:#fff;border:none;border-radius:10px;padding:0 10px;font-size:14px;">
              ${UniversityCatalog.countries.map(c => `<option value="${c}" ${s.targetCountry === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
        </div>
        <div style="border-top:0.5px solid rgba(255,255,255,0.08);padding-top:10px;">
          <div style="font-family:var(--font-mono);font-size:10px;color:rgba(255,255,255,0.5);margin-bottom:4px;">UNIVERSITY</div>
          <select id="onboardUni" style="width:100%;height:36px;background:transparent;color:var(--crimzon);border:none;font-size:15px;font-weight:600;">
            ${UniversityCatalog.universities(s.targetCountry).map(u => `<option value="${u.name}" ${s.targetUniversity === u.name ? 'selected' : ''}>${u.name}</option>`).join('')}
          </select>
        </div>
      </div>

      <div style="margin-bottom:18px;">
        <div style="font-family:var(--font-mono);font-size:10px;color:rgba(255,255,255,0.5);margin-bottom:8px;">CURRENT STAGE</div>
        <div style="display:flex;gap:8px;">
          ${[['Offer Letter Received', 'Offer Letter'], ['Applying', 'Applying'], ['Just Exploring', 'Exploring']].map(([val, lbl]) => `
            <button class="stage-pill" data-stage="${val}" style="flex:1;padding:10px 4px;border-radius:9999px;border:0.8px solid ${s.studentStage === val ? 'var(--crimzon)' : 'rgba(255,255,255,0.1)'};background:${s.studentStage === val ? 'var(--crimzon)' : 'rgba(28,28,30,0.85)'};color:${s.studentStage === val ? '#fff' : 'rgba(255,255,255,0.72)'};font-size:12px;font-weight:600;cursor:pointer;">${lbl}</button>
          `).join('')}
        </div>
      </div>

      <button id="onboardSaveBtn" class="btn-primary" style="margin-bottom:12px;">${isEditing ? 'Save Profile' : 'Continue'} ${svgIcon('arrow.right', 16, '#fff')}</button>
      ${isEditing ? `<button id="signOutBtn" style="width:100%;background:none;border:none;color:var(--red);font-size:15px;font-weight:600;padding:8px;cursor:pointer;">Sign Out</button>` : ''}
    </div>`;
  }

  function renderStudentShell() {
    const s = store.state;
    let body = '';
    if (ui.activeThreadId && !ui.activeThreadIsMentor) {
      body = renderChatThread();
    } else if (ui.activeKitPhase) {
      body = renderKitDetail();
    } else {
      switch (s.selectedTab) {
        case 0: body = renderHomeView(); break;
        case 1: body = renderPeersView(); break;
        case 2: body = renderChatList(false); break;
        case 3: body = renderKitView(); break;
        default: body = renderSessionsView(); break;
      }
    }

    const tabs = [
      { id: 0, title: t('app.tab.home', 'Home'), icon: 'house.fill' },
      { id: 1, title: t('app.tab.mentors', 'Mentors'), icon: 'person.2.fill' },
      { id: 2, title: t('app.tab.chat', 'Chat'), icon: 'bubble.left.and.bubble.right.fill', badge: s.threads.some(th => th.unread) },
      { id: 3, title: t('app.tab.kit', 'Kit'), icon: 'briefcase.fill' },
      { id: 4, title: t('app.tab.sessions', 'Sessions'), icon: 'calendar' }
    ];

    const showDock = !s.isInChatThread;
    return `${body}
      ${showDock ? `<div class="btdt-btdt-tab-dock-wrap"><div class="btdt-tab-dock">
        ${tabs.map(tb => `<button class="btdt-tab-item ${s.selectedTab === tb.id ? 'active' : ''}" data-student-tab="${tb.id}">
          ${svgIcon(tb.icon, 18, s.selectedTab === tb.id ? '#ff5a2e' : 'rgba(255,255,255,0.6)')}
          ${tb.badge ? '<span class="btdt-tab-badge-dot"></span>' : ''}
          <span class="btdt-tab-label">${tb.title}</span>
        </button>`).join('')}
      </div></div>` : ''}
      ${ui.showProfileSheet ? `<div class="btdt-sheet-backdrop"><div class="btdt-sheet-panel large">
        <div class="btdt-nav-bar" style="border-bottom:0.5px solid rgba(255,255,255,0.1);"><span></span><span></span><button id="closeProfileSheet" class="btdt-nav-btn">Done</button></div>
        ${renderStudentOnboarding(true)}
      </div></div>` : ''}
    `;
  }

  function renderHomeView() {
    const s = store.state;
    const dest = s.universityUndecided ? s.targetCountry : s.targetUniversity;
    const onlineCount = s.peers.filter(p => p.isOnline).length;
    const initial = (s.userName || 'S').slice(0, 1).toUpperCase();
    return `<div class="scroll-area" style="padding:4px 16px 104px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;width:100%;">
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">${logoMark(20)}<span style="font-size:20px;font-weight:700;">BTDT</span></div>
        <button id="openProfileBtn" style="display:flex;align-items:center;justify-content:flex-end;gap:8px;background:none;border:none;cursor:pointer;text-align:right;margin-left:auto;min-width:0;max-width:68%;">
          <div style="min-width:0;">
            <div style="font-size:12px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.userName || 'Student'}</div>
            <div style="font-size:10px;font-weight:500;color:var(--crimzon);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.homeCountry} → ${dest}</div>
          </div>
          <div style="width:34px;height:34px;border-radius:50%;background:rgba(255,90,46,0.22);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--crimzon);flex-shrink:0;">${initial}</div>
        </button>
      </div>

      <div class="btdt-card-hero" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span class="pill-badge" style="background:rgba(255,90,46,0.22);color:var(--crimzon);">${s.studentStage.toUpperCase()}</span>
          <span style="font-size:11px;font-weight:600;color:var(--green);display:flex;align-items:center;gap:4px;"><span style="width:6px;height:6px;border-radius:50%;background:var(--green);display:inline-block;"></span>${onlineCount} Mentors Online</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:rgba(0,0,0,0.28);border-radius:12px;margin-bottom:14px;">
          <div><div style="font-family:var(--font-mono);font-size:10px;color:rgba(255,255,255,0.5);">FROM</div><div style="font-size:15px;font-weight:700;">${s.homeCountry}</div></div>
          ${svgIcon('airplane', 16, '#ff5a2e')}
          <div style="text-align:right;"><div style="font-family:var(--font-mono);font-size:10px;color:rgba(255,255,255,0.5);">DESTINATION</div><div style="font-size:15px;font-weight:700;">${dest}</div><div style="font-size:11px;color:rgba(255,255,255,0.55);">${s.targetCountry}</div></div>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="go-tab" data-tab="2" style="flex:1;padding:11px;border-radius:9999px;border:none;background:var(--crimzon);color:#fff;font-size:14px;font-weight:600;cursor:pointer;">${t('app.home.askSenior', 'Ask a Senior')}</button>
          <button class="go-tab" data-tab="4" style="flex:1;padding:11px;border-radius:9999px;border:0.8px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.08);color:#fff;font-size:14px;font-weight:600;cursor:pointer;">${t('app.home.mySessions', 'My Sessions')} (${s.sessions.length})</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--crimzon);">${t('app.home.nextMilestone', 'NEXT MILESTONE')}</span>
          <span style="font-size:11px;color:rgba(255,255,255,0.6);">${s.studentStage}</span>
        </div>
        <div style="font-size:15px;font-weight:600;margin-bottom:4px;">Finalize VPD, transcripts & statement of purpose</div>
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:10px;">Get your documents reviewed by someone admitted to your course.</div>
        <button class="go-tab" data-tab="4" style="padding:6px 12px;border-radius:9999px;border:none;background:rgba(255,90,46,0.2);color:var(--crimzon);font-size:12px;font-weight:600;cursor:pointer;">${t('app.home.bookCall', 'Book 15-min Mentor Call →')}</button>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:10px;">
        <span style="font-size:17px;font-weight:600;color:#fff;white-space:nowrap;">${t('app.home.recentActivity', 'Recent Mentor Activity')}</span>
        <button class="go-tab" data-tab="2" style="background:none;border:none;padding:0;color:var(--crimzon);font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap;margin-left:auto;text-align:right;">${t('app.home.openChat', 'Open Chat')}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
        ${s.threads.slice(0, 2).map(th => `<button class="go-tab card" data-tab="2" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:none;cursor:pointer;color:#fff;padding:12px;">
          <div style="width:38px;height:38px;border-radius:50%;background:rgba(255,90,46,0.2);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--crimzon);flex-shrink:0;">${th.peer.name[0]}</div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;"><span style="font-size:14px;font-weight:600;">${th.peer.name}</span><span style="font-size:11px;color:var(--text-secondary);">${th.messages[th.messages.length - 1]?.timestamp || 'Now'}</span></div>
            <div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${th.messages[th.messages.length - 1]?.text || ''}</div>
          </div>
        </button>`).join('')}
      </div>

      <div style="font-size:17px;font-weight:600;margin-bottom:10px;">${s.targetCountry} ${t('app.home.quickFacts', 'Quick Facts')}</div>
      <div style="display:flex;gap:10px;margin-bottom:16px;">
        ${[['LIVING', '€950/mo', 'eurosign.circle.fill'], ['INTAKE', 'Oct / Apr', 'calendar'], ['HOUSING', '8w prior', 'house.fill']].map(([l, v, ic]) => `
          <div class="card" style="flex:1;padding:12px;border-radius:12px;">
            ${svgIcon(ic, 14, '#ff5a2e')}
            <div style="font-size:14px;font-weight:700;margin:6px 0 2px;">${v}</div>
            <div style="font-family:var(--font-mono);font-size:9px;font-weight:700;color:rgba(255,255,255,0.5);">${l}</div>
          </div>
        `).join('')}
      </div>

      <div class="card" style="display:flex;align-items:center;gap:12px;">
        ${svgIcon('shield.checkered', 24, '#ff5a2e')}
        <div>
          <div style="font-size:14px;font-weight:600;">${t('app.home.safeChat', 'Protected Safe-Chat')}</div>
          <div style="font-size:12px;color:var(--text-secondary);">${t('app.home.safeChatDesc', 'Phone numbers, emails, and off-platform links are automatically blocked.')}</div>
        </div>
      </div>
    </div>`;
  }

  function renderPeersView() {
    const s = store.state;
    let peers = store.getRoutePeers();
    if (ui.peerFilter === 'Top Aura') peers = [...peers].sort((a, b) => b.aura - a.aura);
    const dest = s.universityUndecided ? s.targetCountry : s.targetUniversity;
    return `<div class="btdt-nav-bar"><button class="btdt-nav-btn go-tab" data-tab="0">${logoMark(18)}</button><span class="btdt-nav-title">${t('app.peers.title', 'Mentors')}</span><span style="font-size:11px;font-weight:600;color:var(--green);white-space:nowrap;flex-shrink:0;">● ${peers.filter(p => p.isOnline).length} Online</span></div>
    <div class="scroll-area" style="padding:8px 16px 104px;">
      <div class="segmented" style="margin-bottom:12px;">
        ${['All', 'Top Aura'].map(f => `<button class="peer-filter-btn ${ui.peerFilter === f ? 'active' : ''}" data-filter="${f}">${f}</button>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
        <span style="font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--crimzon);">${s.homeCountry} → ${dest}</span>
        <span style="font-size:11px;color:var(--text-secondary);">${peers.length} mentors</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${peers.map(p => `<div class="card" style="padding:12px;border-radius:14px;">
          <div class="open-mentor-detail" data-peer-id="${p.id}" style="display:flex;align-items:center;gap:10px;margin-bottom:8px;cursor:pointer;">
            <div style="position:relative;width:40px;height:40px;border-radius:50%;background:rgba(255,90,46,0.22);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--crimzon);flex-shrink:0;">
              ${p.name[0]}
              ${p.isOnline ? '<span style="position:absolute;bottom:0;right:0;width:10px;height:10px;border-radius:50%;background:var(--green);border:1.5px solid var(--card-surface);"></span>' : ''}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:15px;font-weight:600;">${p.name}</div>
              <div style="font-size:11px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.degree} · ${p.year}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:11px;font-weight:700;color:var(--crimzon);">${p.aura} Aura</div>
              <div style="font-size:11px;color:${p.isOnline ? 'var(--green)' : 'var(--text-secondary)'};">${p.isOnline ? `~${p.replyMinutes}m` : 'Offline · 2h ago'}</div>
            </div>
          </div>
          <div style="font-size:12px;color:rgba(255,255,255,0.78);margin-bottom:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.bio}</div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="go-tab" data-tab="2" style="padding:5px 10px;border-radius:7px;border:none;background:var(--crimzon);color:#fff;font-size:12px;font-weight:600;cursor:pointer;">${t('app.peers.message', 'Message')}</button>
            <button class="book-mentor-btn" data-peer-id="${p.id}" style="padding:5px 10px;border-radius:7px;border:none;background:rgba(255,255,255,0.12);color:#fff;font-size:12px;font-weight:600;cursor:pointer;">${t('app.peers.book', 'Book Session')}</button>
            <span style="margin-left:auto;font-size:11px;color:var(--text-secondary);">${p.languages.join(' · ')}</span>
          </div>
        </div>`).join('')}
      </div>
    </div>
    ${ui.selectedMentor ? renderMentorDetailSheet(ui.selectedMentor) : ''}
    ${ui.bookingMentor ? renderBookSessionSheet(ui.bookingMentor) : ''}`;
  }

  function renderMentorDetailSheet(m) {
    return `<div class="btdt-sheet-backdrop"><div class="btdt-sheet-panel medium" style="padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <span style="font-size:17px;font-weight:600;">Mentor Profile</span>
        <button id="closeMentorDetail" class="btdt-nav-btn">Done</button>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
        <div style="width:64px;height:64px;border-radius:50%;background:rgba(255,90,46,0.22);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:var(--crimzon);">${m.name[0]}</div>
        <div><div style="font-size:20px;font-weight:700;">${m.name}</div><div style="font-size:12px;color:var(--text-secondary);">${m.degree} · ${m.year}</div><div style="font-size:12px;font-weight:600;color:var(--crimzon);">${m.aura} Aura · ~${m.replyMinutes}m avg reply</div></div>
      </div>
      <div class="card" style="margin-bottom:12px;"><div style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary);margin-bottom:4px;">ABOUT</div><div style="font-size:14px;">${m.bio}</div></div>
      <div style="display:flex;gap:12px;margin-top:auto;">
        <button id="detailMsgBtn" class="btn-secondary" style="flex:1;">Message</button>
        <button id="detailBookBtn" class="btn-primary" style="flex:1;">Book Session</button>
      </div>
    </div></div>`;
  }

  function renderBookSessionSheet(m) {
    const tiers = ['Async Q&A (€15)', '1-on-1 Video Call (€25)', 'Airport Concierge (€80)'];
    const slots = ['Mon · 10:30', 'Wed · 12:30', 'Next Available'];
    if (!ui.bookingSlot) ui.bookingSlot = slots[0];
    return `<div class="btdt-sheet-backdrop"><div class="btdt-sheet-panel large" style="padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
        <span style="font-size:17px;font-weight:600;">Book Session</span>
        <button id="closeBooking" class="btdt-nav-btn">Cancel</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
        <div style="width:42px;height:42px;border-radius:50%;background:rgba(255,90,46,0.22);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--crimzon);">${m.name[0]}</div>
        <div><div style="font-size:16px;font-weight:600;">${m.name}</div><div style="font-size:12px;color:var(--text-secondary);">${m.year}</div></div>
      </div>
      <div style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary);margin-bottom:8px;">SESSION TYPE</div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px;">
        ${tiers.map(tr => `<button class="tier-opt" data-tier="${tr}" style="display:flex;justify-content:space-between;align-items:center;padding:12px;border-radius:12px;background:${ui.bookingTier === tr ? 'rgba(255,90,46,0.18)' : 'var(--card-surface)'};border:1px solid ${ui.bookingTier === tr ? 'var(--crimzon)' : 'rgba(255,255,255,0.08)'};color:#fff;font-size:14px;font-weight:600;cursor:pointer;">
          <span>${tr}</span>${ui.bookingTier === tr ? svgIcon('checkmark.circle.fill', 18, '#ff5a2e') : ''}
        </button>`).join('')}
      </div>
      <div style="font-family:var(--font-mono);font-size:10px;color:var(--text-secondary);margin-bottom:8px;">TIME SLOT</div>
      <div style="display:flex;gap:8px;margin-bottom:24px;">
        ${slots.map(sl => `<button class="slot-opt" data-slot="${sl}" style="flex:1;padding:10px 4px;border-radius:9999px;border:none;background:${ui.bookingSlot === sl ? 'var(--crimzon)' : 'var(--card-surface)'};color:#fff;font-size:12px;font-weight:600;cursor:pointer;">${sl}</button>`).join('')}
      </div>
      <button id="confirmBookingBtn" class="btn-primary" style="margin-top:auto;">Confirm Booking</button>
    </div></div>`;
  }

  function renderChatList(isMentor) {
    const s = store.state;
    const threads = isMentor ? s.mentorThreads : s.threads;
    return `<div class="btdt-nav-bar"><button class="btdt-nav-btn go-tab" data-tab="0">${logoMark(18)}</button><span class="btdt-nav-title">${t('app.chat.title', 'Messages')}</span><button id="safeChatBadgeBtn" style="background:none;border:none;font-size:11px;font-weight:600;color:var(--crimzon);display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;cursor:pointer;">${svgIcon('shield.checkered', 14, '#ff5a2e')}</button></div>
    <div class="scroll-area" style="padding:8px 16px 104px;">
      <div class="card" style="padding:0;overflow:hidden;">
        ${threads.map((th, idx) => `<button class="open-thread-btn" data-thread-id="${th.id}" data-mentor="${isMentor}" style="width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;background:transparent;border:none;border-bottom:${idx < threads.length - 1 ? '0.5px solid rgba(255,255,255,0.08)' : 'none'};color:#fff;text-align:left;cursor:pointer;">
          <div style="width:44px;height:44px;border-radius:50%;background:rgba(255,90,46,0.2);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--crimzon);flex-shrink:0;">${th.peer.name[0]}</div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;"><span style="font-size:16px;font-weight:600;">${th.peer.name}</span><span style="font-size:12px;color:var(--text-secondary);">${th.messages[th.messages.length - 1]?.timestamp || '9:41 AM'}</span></div>
            <div style="font-size:14px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${th.messages[th.messages.length - 1]?.text || ''}</div>
          </div>
          ${svgIcon('chevron.right', 14, 'rgba(255,255,255,0.3)')}
        </button>`).join('')}
      </div>
    </div>`;
  }

  function renderChatThread() {
    const s = store.state;
    const list = ui.activeThreadIsMentor ? s.mentorThreads : s.threads;
    const th = list.find(t => t.id === ui.activeThreadId);
    if (!th) return '';
    return `<div class="btdt-nav-bar"><button id="chatBackBtn" class="btdt-nav-btn">${svgIcon('chevron.left', 18)} Back</button><span class="btdt-nav-title">${th.peer.name}</span><button id="chatSafetyBtn" class="btdt-nav-btn">${svgIcon('shield.checkered', 18, '#ff5a2e')}</button></div>
    <div class="scroll-area" style="padding:12px 16px;display:flex;flex-direction:column;gap:10px;">
      ${th.messages.map(m => `<div style="display:flex;justify-content:${m.isFromMe ? 'flex-end' : 'flex-start'};">
        <div style="max-width:78%;padding:10px 14px;border-radius:18px;background:${m.isFromMe ? 'var(--crimzon)' : 'var(--card-surface)'};color:#fff;font-size:15px;">${m.text}</div>
      </div>`).join('')}
    </div>
    ${ui.blockedWarning ? `<div style="padding:8px 14px;background:rgba(255,59,48,0.14);color:var(--red);font-size:12px;font-weight:600;">${ui.blockedWarning}</div>` : ''}
    <div style="margin:0 16px 26px;padding:8px 12px;background:var(--card-surface);border-radius:9999px;display:flex;align-items:center;gap:8px;">
      <button id="chatAttachBtn" style="background:none;border:none;cursor:pointer;display:flex;">${svgIcon('plus.circle.fill', 26, '#ff5a2e')}</button>
      <input id="chatDraftInput" class="field-input" placeholder="Message ${th.peer.name}..." style="background:rgba(255,255,255,0.08);padding:8px 12px;border-radius:9999px;font-size:14px;" />
      <button id="chatSendBtn" style="background:none;border:none;cursor:pointer;display:flex;">${svgIcon('arrow.up.circle.fill', 26, '#ff5a2e')}</button>
    </div>
    ${ui.showSafetyPopup ? `<div class="alert-backdrop"><div class="alert-box">
      <div style="padding:18px 16px 14px;">
        <div style="font-size:17px;font-weight:600;margin-bottom:6px;">Safe Student Protocol</div>
        <div style="font-size:13px;color:rgba(255,255,255,0.8);line-height:1.35;">For your safety, neither mentors nor mentees may share personal phone numbers, emails, or move conversations outside BTDT.</div>
      </div>
      <button id="acceptSafetyBtn" class="alert-btn" style="color:var(--crimzon);font-weight:600;">I Accept</button>
      <button id="declineSafetyBtn" class="alert-btn" style="color:#fff;">No</button>
    </div></div>` : ''}`;
  }

  function renderKitView() {
    const s = store.state;
    const done = s.kitTasks.filter(t => t.isDone).length;
    const zoneMeta = {
      '1. Pre-Arrival & Applying': { icon: 'doc.text.magnifyingglass', sub: 'Documents, Proof of Funds & Visa Interview', color: '#ff5a2e', bg: 'rgba(255,90,46,0.18)' },
      '2. Essentials & Packing': { icon: 'bag.fill', sub: 'Packing & Shopping List Before Departure', color: '#0a84ff', bg: 'rgba(10,132,255,0.18)' },
      '3. Post-Landing Setup': { icon: 'airplane.arrival', sub: 'eSIM, Airport Transit & Student Bank Account', color: '#ff9f0a', bg: 'rgba(255,159,10,0.18)' },
      '4. Post-Arrival Essentials': { icon: 'building.columns.fill', sub: 'Public Health Insurance, City Reg & Student ID', color: '#34c759', bg: 'rgba(52,199,89,0.18)' }
    };
    return `<div class="btdt-nav-bar"><button class="btdt-nav-btn go-tab" data-tab="0">${logoMark(18)}</button><span class="btdt-nav-title">${t('app.kit.title', 'Relocation Kit')}</span><span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--crimzon);padding:4px 8px;border:0.8px solid rgba(255,255,255,0.14);border-radius:9999px;white-space:nowrap;flex-shrink:0;">${done}/${s.kitTasks.length} Done</span></div>
    <div class="scroll-area" style="padding:12px 16px 104px;">
      <div class="card" style="margin-bottom:14px;">
        <div style="font-size:14px;font-weight:600;">Personalized for ${s.homeCountry} → ${s.targetUniversity}</div>
        <div style="font-size:12px;color:var(--text-secondary);">Tasks & notes are kept up to date by your matched mentors.</div>
      </div>
      <div class="card" style="padding:0;overflow:hidden;">
        ${KitPhaseList.map((phase, idx) => {
          const tasks = s.kitTasks.filter(t => t.phase === phase);
          const d = tasks.filter(t => t.isDone).length;
          const m = zoneMeta[phase] || zoneMeta['1. Pre-Arrival & Applying'];
          return `<button class="open-kit-phase" data-phase="${phase}" style="width:100%;display:flex;align-items:center;gap:14px;padding:12px 14px;background:transparent;border:none;border-bottom:${idx < 3 ? '0.5px solid rgba(255,255,255,0.08)' : 'none'};color:#fff;text-align:left;cursor:pointer;">
            <div style="width:46px;height:46px;border-radius:12px;background:${m.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${svgIcon(m.icon, 22, m.color)}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:16px;font-weight:600;">${phase}</div>
              <div style="font-size:12px;color:var(--text-secondary);">${m.sub}</div>
            </div>
            <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;padding:4px 8px;background:rgba(255,255,255,0.08);border-radius:9999px;white-space:nowrap;flex-shrink:0;">${d}/${tasks.length}</span>
            ${svgIcon('chevron.right', 14, 'rgba(255,255,255,0.3)')}
          </button>`;
        }).join('')}
      </div>
    </div>`;
  }

  function renderKitDetail() {
    const s = store.state;
    const tasks = s.kitTasks.filter(t => t.phase === ui.activeKitPhase);
    return `<div class="btdt-nav-bar"><button id="kitBackBtn" class="btdt-nav-btn">${svgIcon('chevron.left', 18)} Kit</button><span class="btdt-nav-title">${ui.activeKitPhase}</span><span></span></div>
    <div class="scroll-area" style="padding:12px 16px 104px;">
      <div class="card" style="padding:0;overflow:hidden;margin-bottom:16px;">
        ${tasks.map((tk, idx) => `<button class="toggle-kit-task" data-task-id="${tk.id}" style="width:100%;display:flex;align-items:flex-start;gap:12px;padding:12px 14px;background:transparent;border:none;border-bottom:${idx < tasks.length - 1 ? '0.5px solid rgba(255,255,255,0.08)' : 'none'};color:#fff;text-align:left;cursor:pointer;">
          ${svgIcon(tk.isDone ? 'checkmark.circle.fill' : 'circle', 22, tk.isDone ? '#34c759' : 'rgba(255,255,255,0.4)')}
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:600;${tk.isDone ? 'text-decoration:line-through;opacity:0.6;' : ''}">${tk.title}</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.78);margin:2px 0;">${tk.mentorNote}</div>
            <div style="font-size:11px;color:var(--crimzon);">${tk.updatedByMentor}</div>
          </div>
        </button>`).join('')}
      </div>
      <div class="card" style="display:flex;gap:8px;align-items:center;">
        <input id="newKitTaskInput" class="field-input" placeholder="e.g. Bring notarized birth certificate" style="font-size:14px;" />
        <button id="addKitTaskBtn" style="padding:7px 12px;border-radius:8px;border:none;background:var(--crimzon);color:#fff;font-size:13px;font-weight:600;cursor:pointer;">Add</button>
      </div>
    </div>`;
  }

  function renderSessionsView() {
    const s = store.state;
    return `<div class="btdt-nav-bar"><button class="btdt-nav-btn go-tab" data-tab="0">${logoMark(18)}</button><span class="btdt-nav-title">${t('app.sessions.title', 'Sessions')}</span><span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--crimzon);">${s.sessions.length} Active</span></div>
    <div class="scroll-area" style="padding:12px 16px 104px;">
      <div style="font-size:12px;color:var(--text-secondary);margin:0 0 8px 4px;text-transform:uppercase;">${t('app.sessions.upcoming', 'Upcoming & Active')}</div>
      <div class="card" style="padding:0;overflow:hidden;">
        ${s.sessions.map((ss, idx) => `<div style="padding:12px 14px;border-bottom:${idx < s.sessions.length - 1 ? '0.5px solid rgba(255,255,255,0.08)' : 'none'};">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span style="font-size:16px;font-weight:600;">${ss.peerName}</span><span style="font-size:12px;font-weight:600;color:var(--crimzon);">${ss.status}</span></div>
          <div style="font-size:14px;color:var(--text-secondary);">${ss.type} · ${ss.dateLabel}</div>
        </div>`).join('')}
      </div>
    </div>`;
  }

  function renderMentorShell() {
    const s = store.state;
    let body = '';
    if (ui.activeThreadId && ui.activeThreadIsMentor) {
      body = renderChatThread();
    } else {
      switch (s.mentorTab) {
        case 0: body = renderChatList(true); break;
        case 1: body = renderMentorRequests(); break;
        case 2: body = renderMentorEarnings(); break;
        default: body = renderMentorProfile(); break;
      }
    }
    const tabs = [
      { id: 0, title: 'Chat', icon: 'bubble.left.and.bubble.right.fill' },
      { id: 1, title: 'Requests', icon: 'tray.full.fill' },
      { id: 2, title: 'Earnings', icon: 'eurosign.circle.fill' },
      { id: 3, title: 'Profile', icon: 'person.crop.circle.fill' }
    ];
    return `${body}
      ${!s.isInChatThread ? `<div class="btdt-btdt-tab-dock-wrap"><div class="btdt-tab-dock">
        ${tabs.map(tb => `<button class="btdt-tab-item ${s.mentorTab === tb.id ? 'active' : ''}" data-mentor-tab="${tb.id}">
          ${svgIcon(tb.icon, 18, s.mentorTab === tb.id ? '#ff5a2e' : 'rgba(255,255,255,0.58)')}
          <span class="btdt-tab-label">${tb.title}</span>
        </button>`).join('')}
      </div></div>` : ''}
    `;
  }

  function renderMentorRequests() {
    const s = store.state;
    return `<div class="btdt-nav-bar"><span style="font-size:12px;font-weight:600;color:${s.isMentorOnline ? 'var(--green)' : 'var(--red)'};">● ${s.isMentorOnline ? 'Online' : 'Offline'}</span><span class="btdt-nav-title">Requests</span><span></span></div>
    <div class="scroll-area" style="padding:10px 16px 104px;">
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${s.mentorRequests.map(r => `<div class="card" style="border-radius:20px;border:0.75px solid rgba(255,255,255,0.1);">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,90,46,0.18);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--crimzon);">${r.studentName[0]}</div>
            <div style="flex:1;"><div style="font-size:16px;font-weight:600;">${r.studentName}</div><div style="font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--crimzon);">${r.route.toUpperCase()}</div></div>
            <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;padding:5px 10px;background:rgba(255,255,255,0.07);border-radius:9999px;">${r.tier}</span>
          </div>
          <div style="font-size:14px;color:rgba(255,255,255,0.88);margin-bottom:12px;">“${r.topic}”</div>
          ${r.status === 'pending' ? `<div style="display:flex;justify-content:space-between;">
            <button class="req-action" data-id="${r.id}" data-status="declined" style="background:none;border:none;color:rgba(255,255,255,0.55);font-size:12px;cursor:pointer;">Decline</button>
            <button class="req-action" data-id="${r.id}" data-status="accepted" style="padding:8px 18px;border-radius:9999px;border:none;background:var(--crimzon);color:#fff;font-size:12px;font-weight:600;cursor:pointer;">Accept →</button>
          </div>` : `<div style="font-size:12px;font-weight:600;color:${r.status === 'accepted' ? 'var(--green)' : 'var(--text-secondary)'};">● ${r.status === 'accepted' ? 'Accepted · Ready in Chat' : 'Declined'}</div>`}
        </div>`).join('')}
      </div>
    </div>`;
  }

  function renderMentorEarnings() {
    return `<div class="btdt-nav-bar"><span></span><span class="btdt-nav-title">Earnings</span><span></span></div>
    <div class="scroll-area" style="padding:10px 16px 104px;">
      <div class="btdt-card-hero" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
          <span style="font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--crimzon);">PAYOUT BALANCE</span>
          <span style="font-size:11px;font-weight:600;color:var(--green);">Stripe Instant</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-family:var(--font-rounded);font-size:38px;font-weight:700;">€460.00</span>
          <span style="font-size:12px;font-weight:600;color:rgba(255,255,255,0.72);">24 sessions ›</span>
        </div>
      </div>
    </div>`;
  }

  function renderMentorProfile() {
    const s = store.state;
    return `<div class="btdt-nav-bar"><span></span><span class="btdt-nav-title">Mentor Profile</span><button id="signOutBtn" style="background:none;border:none;color:var(--red);font-size:12px;font-weight:600;cursor:pointer;">Sign Out</button></div>
    <div class="scroll-area" style="padding:10px 16px 104px;">
      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px;">
          <div style="width:64px;height:64px;border-radius:50%;background:rgba(255,90,46,0.22);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:var(--crimzon);">${(s.userName || 'M')[0]}</div>
          <div><div style="font-size:17px;font-weight:600;">${s.userName || 'Mentor'}</div><div style="font-size:12px;font-weight:600;color:var(--crimzon);">Aura 99/100 · Very Good Aura</div></div>
        </div>
        <div style="font-size:12px;color:rgba(255,255,255,0.85);">${s.mentorBio}</div>
      </div>
      <div class="card" style="display:flex;align-items:center;gap:12px;">
        <img src="${UniversityCatalog.assetPath(s.mentorUniversity)}" style="width:64px;height:42px;object-fit:contain;" alt="" />
        <div><div style="font-size:14px;font-weight:600;">${s.mentorHomeCountry} → ${s.mentorUniversity}</div><div style="font-size:12px;color:var(--text-secondary);">${s.mentorHostCountry} · ${s.mentorDegree}</div></div>
      </div>
    </div>`;
  }

  function bindEvents() {
    const q = id => document.getElementById(id);
    if (q('btdtSplash')) q('btdtSplash').onclick = () => { ui.showSplash = false; render(); };
    if (q('toggleAuthMode')) q('toggleAuthMode').onclick = () => { ui.authMode = ui.authMode === 'signIn' ? 'signUp' : 'signIn'; ui.authError = null; render(); };
    if (q('authBackBtn')) q('authBackBtn').onclick = () => { ui.authMode = 'signIn'; ui.authError = null; render(); };
    if (q('authSubmitBtn')) q('authSubmitBtn').onclick = () => {
      const email = (q('authEmail')?.value || '').trim();
      const pass = q('authPassword')?.value || '';
      if (ui.authMode === 'signIn') {
        if (email === '1' && pass === '1') { store.completeAuth('Admin', 'admin@btdt.app', true); return; }
        const mentees = { '2': ['Priya Deshmukh', 'priya@btdt.app'], '3': ['Karthik Nair', 'karthik@btdt.app'], '4': ['Riya Verma', 'riya@btdt.app'] };
        if (mentees[email] && pass === email) { store.state.userRole = 'student'; store.state.studentOnboarded = true; store.completeAuth(mentees[email][0], mentees[email][1]); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { ui.authError = 'Enter a valid email address.'; render(); return; }
        if (pass.length < 8 || !/[A-Z]/.test(pass) || !/[0-9]/.test(pass)) { ui.authError = 'Password needs 8+ chars, 1 uppercase letter, and 1 number.'; render(); return; }
        ui.authError = null; store.completeAuth(store.state.userName || 'Student', email);
      } else {
        const f = (q('authFirst')?.value || '').trim();
        const l = (q('authLast')?.value || '').trim();
        if (f.length < 2 || l.length < 1) { ui.authError = 'Enter your first and last name.'; render(); return; }
        ui.authError = null; store.state.studentOnboarded = false; store.state.userRole = ''; store.completeAuth(`${f} ${l}`, email || 'student@btdt.app');
      }
    };
    if (q('googleOAuthBtn')) q('googleOAuthBtn').onclick = () => { ui.oauthProvider = 'Google'; render(); };
    if (q('appleOAuthBtn')) q('appleOAuthBtn').onclick = () => { ui.oauthProvider = 'Apple'; render(); };
    if (q('closeOAuthBtn')) q('closeOAuthBtn').onclick = () => { ui.oauthProvider = null; render(); };
    if (q('oauthContinueBtn')) q('oauthContinueBtn').onclick = () => {
      const name = (q('oauthName')?.value || '').trim() || 'Student';
      const email = (q('oauthEmail')?.value || '').trim() || 'student@gmail.com';
      ui.oauthProvider = null;
      store.completeAuth(name, email);
    };
    if (q('signOutBtn')) q('signOutBtn').onclick = () => { ui.showProfileSheet = false; ui.activeThreadId = null; ui.activeKitPhase = null; store.signOut(); };
    if (q('pickStudentRole')) q('pickStudentRole').onclick = () => store.selectRole('student');
    if (q('pickMentorRole')) q('pickMentorRole').onclick = () => store.selectRole('mentor');
    if (q('verifyBackBtn')) q('verifyBackBtn').onclick = () => store.selectRole('');
    if (q('verifyEnterBtn')) q('verifyEnterBtn').onclick = () => store.completeMentorVerification(q('verifyEduEmail')?.value || 'aarav@tum.de');
    if (q('onboardBackBtn')) q('onboardBackBtn').onclick = () => store.selectRole('');
    if (q('onboardHome')) q('onboardHome').onchange = e => { store.state.homeCountry = e.target.value; store.notify(); };
    if (q('onboardTargetCountry')) q('onboardTargetCountry').onchange = e => {
      store.state.targetCountry = e.target.value;
      const first = UniversityCatalog.universities(e.target.value)[0];
      if (first) store.state.targetUniversity = first.name;
      store.notify();
    };
    if (q('onboardUni')) q('onboardUni').onchange = e => { store.state.targetUniversity = e.target.value; store.notify(); };
    rootEl.querySelectorAll('.stage-pill').forEach(b => b.onclick = () => { store.state.studentStage = b.dataset.stage; store.notify(); });
    if (q('onboardSaveBtn')) q('onboardSaveBtn').onclick = () => {
      if (q('onboardBio')) store.state.studentBio = q('onboardBio').value;
      store.state.studentOnboarded = true;
      ui.showProfileSheet = false;
      store.notify();
    };
    if (q('openProfileBtn')) q('openProfileBtn').onclick = () => { ui.showProfileSheet = true; render(); };
    if (q('closeProfileSheet')) q('closeProfileSheet').onclick = () => { ui.showProfileSheet = false; render(); };
    rootEl.querySelectorAll('[data-student-tab]').forEach(b => b.onclick = () => { store.state.selectedTab = Number(b.dataset.studentTab); ui.activeThreadId = null; ui.activeKitPhase = null; store.notify(); });
    rootEl.querySelectorAll('[data-mentor-tab]').forEach(b => b.onclick = () => { store.state.mentorTab = Number(b.dataset.mentorTab); ui.activeThreadId = null; store.notify(); });
    rootEl.querySelectorAll('.go-tab').forEach(b => b.onclick = () => { store.state.selectedTab = Number(b.dataset.tab); ui.activeThreadId = null; ui.activeKitPhase = null; store.notify(); });
    rootEl.querySelectorAll('.peer-filter-btn').forEach(b => b.onclick = () => { ui.peerFilter = b.dataset.filter; render(); });
    rootEl.querySelectorAll('.open-mentor-detail').forEach(b => b.onclick = () => { ui.selectedMentor = store.getRoutePeers().find(p => p.id === b.dataset.peerId); render(); });
    if (q('closeMentorDetail')) q('closeMentorDetail').onclick = () => { ui.selectedMentor = null; render(); };
    if (q('detailMsgBtn')) q('detailMsgBtn').onclick = () => { ui.selectedMentor = null; store.state.selectedTab = 2; store.notify(); };
    if (q('detailBookBtn')) q('detailBookBtn').onclick = () => { ui.bookingMentor = ui.selectedMentor; ui.selectedMentor = null; render(); };
    rootEl.querySelectorAll('.book-mentor-btn').forEach(b => b.onclick = () => { ui.bookingMentor = store.getRoutePeers().find(p => p.id === b.dataset.peerId); render(); });
    if (q('closeBooking')) q('closeBooking').onclick = () => { ui.bookingMentor = null; render(); };
    rootEl.querySelectorAll('.tier-opt').forEach(b => b.onclick = () => { ui.bookingTier = b.dataset.tier; render(); });
    rootEl.querySelectorAll('.slot-opt').forEach(b => b.onclick = () => { ui.bookingSlot = b.dataset.slot; render(); });
    if (q('confirmBookingBtn')) q('confirmBookingBtn').onclick = () => {
      store.state.sessions.unshift({ id: 's-' + Date.now(), peerName: ui.bookingMentor.name, type: ui.bookingTier, dateLabel: ui.bookingSlot, status: 'Confirmed' });
      ui.bookingMentor = null;
      store.state.selectedTab = 4;
      store.notify();
    };
    rootEl.querySelectorAll('.open-thread-btn').forEach(b => b.onclick = () => {
      ui.activeThreadId = b.dataset.threadId;
      ui.activeThreadIsMentor = b.dataset.mentor === 'true';
      store.state.isInChatThread = true;
      if (!store.state.safeProtocolAccepted) ui.showSafetyPopup = true;
      store.notify();
    });
    if (q('chatBackBtn')) q('chatBackBtn').onclick = () => { ui.activeThreadId = null; store.state.isInChatThread = false; store.notify(); };
    if (q('chatSafetyBtn')) q('chatSafetyBtn').onclick = () => { ui.showSafetyPopup = true; render(); };
    if (q('safeChatBadgeBtn')) q('safeChatBadgeBtn').onclick = () => showToast('Safe-Chat: Personal contacts & off-platform links are blocked');
    if (q('acceptSafetyBtn')) q('acceptSafetyBtn').onclick = () => { store.state.safeProtocolAccepted = true; ui.showSafetyPopup = false; store.notify(); };
    if (q('declineSafetyBtn')) q('declineSafetyBtn').onclick = () => { ui.showSafetyPopup = false; ui.activeThreadId = null; store.state.isInChatThread = false; store.notify(); };
    if (q('chatSendBtn')) q('chatSendBtn').onclick = () => {
      const txt = (q('chatDraftInput')?.value || '').trim();
      if (!txt) return;
      const blocked = /whatsapp|telegram|instagram|snapchat|signal|gmail|yahoo|outlook|@/i.test(txt) || txt.replace(/\D/g, '').length >= 7;
      if (blocked) { ui.blockedWarning = 'Blocked: Do not share phone numbers, emails, or external apps.'; render(); return; }
      ui.blockedWarning = null;
      const list = ui.activeThreadIsMentor ? store.state.mentorThreads : store.state.threads;
      const th = list.find(t => t.id === ui.activeThreadId);
      if (th) th.messages.push({ id: 'm-' + Date.now(), text: txt, isFromMe: true, timestamp: 'Now' });
      store.notify();
    };
    if (q('chatAttachBtn')) q('chatAttachBtn').onclick = () => showToast('Photo / PDF attachment simulated');
    rootEl.querySelectorAll('.open-kit-phase').forEach(b => b.onclick = () => { ui.activeKitPhase = b.dataset.phase; render(); });
    if (q('kitBackBtn')) q('kitBackBtn').onclick = () => { ui.activeKitPhase = null; render(); };
    rootEl.querySelectorAll('.toggle-kit-task').forEach(b => b.onclick = () => {
      const tk = store.state.kitTasks.find(t => t.id === b.dataset.taskId);
      if (tk) { tk.isDone = !tk.isDone; store.notify(); }
    });
    if (q('addKitTaskBtn')) q('addKitTaskBtn').onclick = () => {
      const val = (q('newKitTaskInput')?.value || '').trim();
      if (!val) return;
      store.state.kitTasks.push({ id: 'kt-' + Date.now(), phase: ui.activeKitPhase, title: val, subtitle: 'Custom checklist item', updatedByMentor: 'Added by you · Just now', mentorNote: 'Shared with your matched mentor for review.', isDone: false });
      store.notify();
    };
    rootEl.querySelectorAll('.req-action').forEach(b => b.onclick = () => {
      const r = store.state.mentorRequests.find(x => x.id === b.dataset.id);
      if (r) { r.status = b.dataset.status; store.notify(); }
    });
  }

  global.BTDTAppUI = {
    mount(el) {
      rootEl = el;
      store.subscribe(() => render());
      render();
      if (ui.showSplash) {
        setTimeout(() => { ui.showSplash = false; render(); }, 2500);
      }
      let lastLang = localStorage.getItem('btdt_user_lang') || localStorage.getItem('btdt_lang') || 'en';
      setInterval(() => {
        const cur = localStorage.getItem('btdt_user_lang') || localStorage.getItem('btdt_lang') || 'en';
        if (cur !== lastLang) { lastLang = cur; render(); }
      }, 400);
    },
    render
  };
})(window);
