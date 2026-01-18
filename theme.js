// theme.js

const THEME_KEY = 'site-theme-mode';
const ACCENT_KEY = 'site-accent-color';

function applyThemeMode(mode) {
  if (mode === 'auto') {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.body.classList.toggle('dark-theme', prefersDark);
  } else {
    document.body.classList.toggle('dark-theme', mode === 'dark');
  }
  updateToggleIcon(mode);
}

function saveThemeMode(mode) {
  localStorage.setItem(THEME_KEY, mode);
  applyThemeMode(mode);
}

function getSavedThemeMode() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

function applyAccent(color) {
  if (!color) return;
  document.documentElement.classList.remove('color-turquoise', 'color-blue', 'color-navy', 'color-purple');
  document.documentElement.classList.add('color-' + color);
  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color === color);
  });
  document.querySelectorAll('.color-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color === color);
  });
}

function saveAccent(color) {
  localStorage.setItem(ACCENT_KEY, color);
  applyAccent(color);
}

function getSavedAccent() {
  return localStorage.getItem(ACCENT_KEY) || 'turquoise';
}

function updateToggleIcon(mode) {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const icon = btn.querySelector('.theme-icon');
  if (!icon) return;
  if (mode === 'dark' || (mode === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    icon.textContent = '🌙';
  } else {
    icon.textContent = '☀️';
  }
}

function initHeaderControls() {
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = getSavedThemeMode();
      const next = current === 'dark' ? 'light' : 'dark';
      saveThemeMode(next);
    });
  }

  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const color = btn.dataset.color;
      saveAccent(color);
    });
  });
}

function initSettingsControls() {
  const saveBtn = document.getElementById('saveSettings');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const selectedMode = document.querySelector('input[name="themeMode"]:checked')?.value || 'light';
      const selectedColor = document.querySelector('.color-option.active')?.dataset.color || getSavedAccent();
      saveThemeMode(selectedMode);
      saveAccent(selectedColor);
      saveBtn.textContent = 'Saved ✓';
      setTimeout(() => saveBtn.textContent = 'Save Settings', 1200);
    });
  }

  document.querySelectorAll('.color-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.color-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  const savedMode = getSavedThemeMode();
  const radio = document.querySelector(`input[name="themeMode"][value="${savedMode}"]`);
  if (radio) radio.checked = true;
}

function initAutoListener() {
  if (!window.matchMedia) return;
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  if (mq.addEventListener) {
    mq.addEventListener('change', () => {
      const mode = getSavedThemeMode();
      if (mode === 'auto') applyThemeMode('auto');
    });
  }
}

// Apply theme IMMEDIATELY on script load
const savedMode = getSavedThemeMode();
const savedAccent = getSavedAccent();
applyThemeMode(savedMode);
applyAccent(savedAccent);

// Bind controls when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initHeaderControls();
    initSettingsControls();
    initAutoListener();
  });
} else {
  initHeaderControls();
  initSettingsControls();
  initAutoListener();
}
