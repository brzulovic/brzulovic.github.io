// GitHub profile widgets (REST API, no token needed)
// Each .github-widget[data-user] container is populated at runtime.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.github-widget[data-user]').forEach(initWidget);
});

async function initWidget(el) {
  const user = el.dataset.user;
  const api = `https://api.github.com/users/${user}`;

  el.innerHTML = `
    <div class="github-widget-loading">Loading ${user}…</div>`;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(api, { headers: { Accept: 'application/vnd.github+json' } }),
      fetch(`${api}/repos?sort=updated&per_page=5`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
    ]);
    if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API error');
    const profile = await userRes.json();
    const repos = await reposRes.json();
    render(el, user, profile, repos);
  } catch (e) {
    el.innerHTML = `
      <div class="github-widget-error">
        Couldn't load GitHub data for <a href="https://github.com/${user}" target="_blank" rel="noopener">${user}</a>
      </div>`;
  }
}

function render(el, user, p, repos) {
  const avatar = p.avatar_url || '';
  const stats = [
    ['Repos', p.public_repos],
    ['Gists', p.public_gists],
    ['Followers', p.followers],
    ['Following', p.following],
  ];

  el.innerHTML = `
    <a class="github-widget-header" href="${p.html_url || 'https://github.com/' + user}" target="_blank" rel="noopener">
      <img class="github-widget-avatar" src="${avatar}" alt="${user}" loading="lazy">
      <div class="github-widget-id">
        <div class="github-widget-name">${p.name || user}</div>
        <div class="github-widget-login">@${p.login}</div>
      </div>
    </a>
    ${p.bio ? `<p class="github-widget-bio">${escapeHtml(p.bio)}</p>` : ''}
    <div class="github-widget-stats">
      ${stats.map(([k, v]) => `<div class="github-widget-stat"><span class="v">${v}</span><span class="k">${k}</span></div>`).join('')}
    </div>
    <ul class="github-widget-repos">
      ${repos.slice(0, 5).map(repoCard).join('')}
    </ul>
    <a class="github-widget-more" href="https://github.com/${user}?tab=repositories" target="_blank" rel="noopener">All repositories →</a>`;
}

function repoCard(r) {
  const lang = r.language ? `<span class="github-widget-lang">${escapeHtml(r.language)}</span>` : '';
  return `
    <li class="github-widget-repo">
      <a href="${r.html_url}" target="_blank" rel="noopener">${escapeHtml(r.name)}</a>
      ${r.description ? `<div class="github-widget-desc">${escapeHtml(r.description)}</div>` : ''}
      <div class="github-widget-meta">
        ${lang}
        <span class="github-widget-stars">★ ${r.stargazers_count}</span>
      </div>
    </li>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
