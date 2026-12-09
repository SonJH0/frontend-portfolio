const githubUser = 'SonJH0';
const projectGrid = document.querySelector('#project-grid');
const projectStatus = document.querySelector('#project-status');
const retryButton = document.querySelector('#retry');
const filters = document.querySelector('#filters');
const projectState = { status: 'idle', repos: [], filter: 'all', detail: '' };

// 외부 데이터는 텍스트로 표시되도록 HTML의 특별한 문자를 변환합니다.
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const projectCard = ({ name, description, language, updated_at }) => {
  const date = updated_at.slice(0, 10);
  const url = `https://github.com/${githubUser}/${encodeURIComponent(name)}`;
  return `<article class="project-card">
    <span class="language">${escapeHtml(language || '언어 미분류')}</span>
    <h3><a href="${url}">${escapeHtml(name)}</a></h3>
    <p>${escapeHtml(description || '저장소에서 프로젝트 파일과 기록을 볼 수 있습니다.')}</p>
    <time datetime="${escapeHtml(date)}">업데이트 · ${escapeHtml(date)}</time>
  </article>`;
};

const renderProjects = () => {
  const { status, repos, filter, detail } = projectState;
  projectGrid.replaceChildren();
  retryButton.hidden = status !== 'error';
  filters.hidden = status !== 'success' || repos.length === 0;
  projectGrid.setAttribute('aria-busy', String(status === 'loading'));

  if (status === 'loading') {
    projectStatus.textContent = '프로젝트 로딩 중…';
    return;
  }
  if (status === 'error') {
    projectStatus.textContent = `프로젝트를 불러올 수 없습니다. ${detail}`;
    return;
  }
  const visible = repos.filter(({ language }) => {
    if (filter === 'python') return language === 'Python';
    if (filter === 'other') return language !== 'Python';
    return true;
  });
  filters.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
  projectStatus.textContent = visible.length ? `저장소 ${visible.length}개` : '표시할 프로젝트가 없습니다.';
  projectGrid.innerHTML = visible.map(projectCard).join('');
};

const loadProjects = async () => {
  if (projectState.status === 'loading') return;
  projectState.status = 'loading';
  renderProjects();
  try {
    const repos = [];
    let page = 1;
    let more = true;
    while (more) {
      const url = `https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=100&page=${page}`;
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error('GitHub에서 요청을 제한했습니다. 잠시 후 다시 시도해 주세요.');
        }
        throw new Error(`GitHub 응답 코드 ${response.status}. 다시 시도해 주세요.`);
      }
      const batch = await response.json();
      repos.push(...batch);
      more = (response.headers.get('Link') || '').includes('rel="next"');
      page += 1;
    }
    projectState.repos = repos;
    projectState.status = 'success';
  } catch (error) {
    projectState.status = 'error';
    projectState.detail = error.message.startsWith('GitHub') ? error.message : '연결 상태를 확인한 뒤 다시 시도해 주세요.';
  }
  renderProjects();
};

filters.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => {
    projectState.filter = button.dataset.filter;
    renderProjects();
  });
});
retryButton.addEventListener('click', loadProjects);
loadProjects();
