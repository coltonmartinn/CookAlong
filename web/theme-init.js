(() => {
  try {
    const saved = JSON.parse(localStorage.getItem('cookalong-preferences') || '{}');
    const theme = ['system', 'light', 'dark'].includes(saved.colorTheme) ? saved.colorTheme : 'light';
    const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark-mode', dark);
    document.documentElement.dataset.appearance = theme;
  } catch (_) {
    document.documentElement.dataset.appearance = 'light';
  }
})();
