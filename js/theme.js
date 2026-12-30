const btn = document.getElementById('theme-toggle');
btn?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  
  // Update icon based on theme
  const icon = btn.querySelector('i');
  if (icon) {
    icon.className = next === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
});

// Initialize icon on page load
window.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('theme-toggle');
  const icon = btn?.querySelector('i');
  const currentTheme = document.documentElement.dataset.theme || 'dark';
  if (icon) {
    icon.className = currentTheme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
});
