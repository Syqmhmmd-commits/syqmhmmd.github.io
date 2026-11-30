document.addEventListener('DOMContentLoaded', () => {
  let allRepos = [];
  let filterText = '';

  const CUSTOM_DESCRIPTIONS = {
    'eclipse-rosemary': 'Personal Linux 4.19 kernel builds for rosemary (lineage-23.2) with Clang LTO, CPU/GPU OC, 16ms PELT, BBR, & KernelSU Next.',
    'zenith-rosemary': 'Custom Linux 4.14 kernel builds for Redmi Note 10S / POCO M5s tuned for daily stability.',
    'source-rosemary-mt6785': 'Kernel source tree for Redmi Note 10S (MT6785) with DVFS, HMP, and charging fixes.',
    'android_kernel_xiaomi_mt6785': 'Kernel source tree for Xiaomi MT6785 (rosemary / maltose / secret).',
    'android_kernel_xiaomi_rosemary': 'Source kernel S-vendor based for Redmi Note 10S / POCO M5s (rosemary).',
    'recovery-rosemary': 'Custom recovery archive (OrangeFox, PBRP, TWRP) for rosemary with SHA256 hashes.',
    'rosemary-releases-web': 'Web portal indexing Eclipse Kernel, Zenith Kernel, and custom recoveries with SHA256 verification.',
    'syqmhmmd.github.io': 'Personal hobbyist terminal-themed portfolio page.'
  };

  function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  function formatRepoTitle(rawName) {
    return (rawName || '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, ch => ch.toUpperCase());
  }

  // 1. Terminal Typing Effect
  const phrases = [
    "make -j$(nproc) ARCH=arm64 LLVM=1",
    "llvm-objdump -d vmlinux | grep probe",
    "sha256sum Eclipse-4.19-rosemary.zip",
    "echo 'Tinkering in progress.'"
  ];

  const typedEl = document.getElementById('typed-cmd');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = "echo 'Tinkering in progress.'";
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
          typedEl.textContent = currentPhrase.substring(0, Math.max(0, charIndex - 1));
          charIndex--;
        } else {
          typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
          charIndex++;
        }

        let typeSpeed = isDeleting ? 28 : 65;

        if (!isDeleting && charIndex === currentPhrase.length) {
          typeSpeed = 1900;
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typeSpeed = 450;
        }
        setTimeout(type, typeSpeed);
      }
      setTimeout(type, 800);
    }
  }

  // 2. Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 3. Render Repositories
  function renderRepos(repos) {
    const container = document.getElementById('github-repos');
    if (!container) return;

    const q = filterText.trim().toLowerCase();
    const list = (Array.isArray(repos) ? repos : [])
      .filter(repo => (repo.name || '').toLowerCase() !== 'syqmhmmd-commits')
      .filter(repo => {
        if (!q) return true;
        const key = (repo.name || '').toLowerCase();
        const desc = repo.description || CUSTOM_DESCRIPTIONS[key] || '';
        const hay = `${repo.name || ''} ${desc} ${repo.language || ''}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);

    if (!list.length) {
      container.innerHTML = `<div class="repo-card"><p>No repositories match "<code>${escapeHTML(filterText)}</code>".</p></div>`;
      return;
    }

    container.innerHTML = list.map(repo => {
      const key = (repo.name || '').toLowerCase();
      const repoName = escapeHTML(formatRepoTitle(repo.name));
      const lang = escapeHTML(repo.language || 'Kernel / Config');
      const rawDesc = (repo.description && repo.description.trim())
        ? repo.description
        : (CUSTOM_DESCRIPTIONS[key] || 'Experimental build & configuration repository for rosemary.');
      const desc = escapeHTML(rawDesc);
      const htmlUrl = escapeHTML(repo.html_url || '#');
      const updated = repo.updated_at
        ? new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        : 'Recent';
      const archived = Boolean(repo.archived);
      const statusLabel = archived ? 'ARCHIVED' : 'ACTIVE';
      const statusClass = archived ? 'tag archived' : 'tag';

      return `
        <a href="${htmlUrl}" target="_blank" rel="noopener noreferrer" class="repo-card">
          <div>
            <div class="repo-top">
              <h3>${repoName}</h3>
              <span class="${statusClass}">${statusLabel}</span>
            </div>
            <p>${desc}</p>
          </div>
          <div class="repo-meta">
            <span>${lang} • ${updated}</span>
            <span>★ ${Number(repo.stargazers_count) || 0}</span>
          </div>
        </a>
      `;
    }).join('');
  }

  function getFallbackRepos() {
    return [
      {
        name: 'Eclipse-rosemary',
        description: CUSTOM_DESCRIPTIONS['eclipse-rosemary'],
        language: 'C',
        html_url: 'https://github.com/Syqmhmmd-commits/Eclipse-rosemary',
        updated_at: '2026-11-30T00:00:00Z',
        stargazers_count: 0,
        archived: false
      },
      {
        name: 'rosemary-releases-web',
        description: CUSTOM_DESCRIPTIONS['rosemary-releases-web'],
        language: 'HTML',
        html_url: 'https://github.com/Syqmhmmd-commits/rosemary-releases-web',
        updated_at: '2026-11-30T00:00:00Z',
        stargazers_count: 0,
        archived: false
      },
      {
        name: 'Zenith-rosemary',
        description: CUSTOM_DESCRIPTIONS['zenith-rosemary'],
        language: 'C',
        html_url: 'https://github.com/Syqmhmmd-commits/Zenith-rosemary',
        updated_at: '2026-11-18T00:00:00Z',
        stargazers_count: 0,
        archived: false
      },
      {
        name: 'recovery-rosemary',
        description: CUSTOM_DESCRIPTIONS['recovery-rosemary'],
        language: 'Recovery',
        html_url: 'https://github.com/Syqmhmmd-commits/recovery-rosemary',
        updated_at: '2026-11-30T00:00:00Z',
        stargazers_count: 0,
        archived: false
      },
      {
        name: 'Source-rosemary-MT6785',
        description: CUSTOM_DESCRIPTIONS['source-rosemary-mt6785'],
        language: 'C',
        html_url: 'https://github.com/Syqmhmmd-commits/Source-rosemary-MT6785',
        updated_at: '2026-11-10T00:00:00Z',
        stargazers_count: 0,
        archived: false
      },
      {
        name: 'Android_kernel_xiaomi_rosemary',
        description: CUSTOM_DESCRIPTIONS['android_kernel_xiaomi_rosemary'],
        language: 'C',
        html_url: 'https://github.com/Syqmhmmd-commits/Android_kernel_xiaomi_rosemary',
        updated_at: '2026-11-05T00:00:00Z',
        stargazers_count: 0,
        archived: false
      }
    ];
  }

  async function fetchGithubRepos() {
    const container = document.getElementById('github-repos');
    if (!container) return;

    const CACHE_KEY = 'gh_repos_data_v4';
    const CACHE_TTL = 1000 * 60 * 30;

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, time } = JSON.parse(cached);
        if (Array.isArray(data) && data.length && Date.now() - time < CACHE_TTL) {
          allRepos = data;
          renderRepos(allRepos);
          return;
        }
      }
    } catch (e) {
      console.warn('LocalStorage unavailable.');
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch('https://api.github.com/users/Syqmhmmd-commits/repos?sort=updated&per_page=10', {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!res.ok) throw new Error('GitHub API error');
      const repos = await res.json();

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data: repos, time: Date.now() }));
      } catch (e) {
        console.warn('Cache write failed.');
      }

      allRepos = repos;
      renderRepos(allRepos);
    } catch (err) {
      allRepos = getFallbackRepos();
      renderRepos(allRepos);
    }
  }

  const searchInput = document.getElementById('repo-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      filterText = e.target.value;
      renderRepos(allRepos);
    });
  }

  fetchGithubRepos();
});