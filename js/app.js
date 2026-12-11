/* =========================================================
   DIGITAL PORTFOLIO APP CONTROLLER
   Đỗ Gia Hân (26040552)
   ========================================================= */

let currentTab = 'intro';
let currentLessonId = null;
let revealObserver = null;

// Bài 2 filter state
let bai2FilterType = 'all';
let bai2SearchQuery = '';

// Lightbox state
let lightboxItems = [];
let lightboxIndex = 0;

/* =========================================================
   NAVIGATION & HASH ROUTING
   ========================================================= */
function navigateTo(tab, lessonId = null, updateHash = true) {
  currentTab = tab;

  document.querySelectorAll('.page-view').forEach((el) => el.classList.add('hidden'));
  const targetSection = document.getElementById(`view-${tab}`);
  if (targetSection) {
    targetSection.classList.remove('hidden');
  }

  // Update Desktop Nav active styling
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.className =
      'nav-btn px-4 py-2 rounded-xl text-sm font-semibold text-y2kDeep bg-y2kWhite border border-y2kLavender hover:bg-y2kPeach/50 transition-all cursor-pointer';
  });
  const activeBtn = document.getElementById(`nav-${tab}`);
  if (activeBtn) {
    activeBtn.className =
      'nav-btn px-4 py-2 rounded-xl text-sm font-semibold text-y2kWhite bg-y2kIris border border-y2kIris shadow-sm transition-all cursor-pointer';
  }

  if (tab === 'projects') {
    if (lessonId) {
      openLessonDetail(lessonId, false);
    } else {
      showProjectsOverview(false);
    }
  }

  if (updateHash) {
    const newHash = tab === 'projects' && lessonId ? `#projects/${lessonId}` : `#${tab}`;
    if (window.location.hash !== newHash) {
      history.pushState(null, '', newHash);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(refreshReveals, 70);
}

function showProjectsOverview(updateHash = true) {
  currentLessonId = null;
  document.getElementById('projects-overview').classList.remove('hidden');
  document.getElementById('project-detail-view').classList.add('hidden');
  renderProjectCards();

  if (updateHash && window.location.hash !== '#projects') {
    history.pushState(null, '', '#projects');
  }
  setTimeout(refreshReveals, 70);
}

function openLessonDetail(id, updateHash = true) {
  const numId = Number(id);
  const lesson = LESSONS_DATA.find((item) => item.id === numId) || LESSONS_DATA[0];
  currentLessonId = lesson.id;

  document.getElementById('projects-overview').classList.add('hidden');
  document.getElementById('project-detail-view').classList.remove('hidden');

  if (updateHash) {
    const targetHash = `#projects/${lesson.id}`;
    if (window.location.hash !== targetHash) {
      history.pushState(null, '', targetHash);
    }
  }

  renderQuickSwitcher(lesson.id);

  const rawGoogleDocUrl =
    typeof GOOGLE_DOCS_LINKS !== 'undefined' && GOOGLE_DOCS_LINKS[lesson.id]
      ? String(GOOGLE_DOCS_LINKS[lesson.id]).trim()
      : '';
  const hasValidGoogleDoc = /^https?:\/\//i.test(rawGoogleDocUrl);
  const googleDocBtnHtml = hasValidGoogleDoc
    ? `
        <a
          href="${rawGoogleDocUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-y2k-code font-bold bg-y2kIris hover:bg-y2kDeep text-y2kWhite border border-y2kIris shadow-sm transition-colors"
        >
          <span>Mở Google Docs Bài ${lesson.id}</span>
          <span>↗</span>
        </a>
      `
    : '';

  const linksHtml = lesson.attachedLinks
    .map(
      (lnk) => `
        <a
          href="${lnk.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-y2k-code font-bold bg-y2kPeach/60 hover:bg-y2kLavender/75 text-y2kDeep border border-y2kPeriwinkle/60 transition-colors"
        >
          <span>${lnk.label}</span>
          <span>↗</span>
        </a>
      `
    )
    .join('');

  const extraReflectHtml = `
    <div class="y2k-reveal rounded-2xl border border-y2kPeriwinkle/70 bg-gradient-to-r from-y2kPeach/35 via-y2kWhite to-y2kLavender/35 p-5 sm:p-6 shadow-y2kSoft">
      <div class="text-xs font-y2k-code font-bold text-y2kIris uppercase tracking-wider mb-2">
        GÓC NHÌN BỔ SUNG · TỪ BÁO CÁO TỔNG HỢP NGOÀI BÀI TẬP
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base">
        <div class="p-3.5 rounded-xl bg-y2kWhite/85 border border-y2kLavender/80">
          <div class="font-y2k-heading font-bold text-y2kDeep mb-1">Mục tiêu mở rộng</div>
          <p class="text-y2kMuted leading-relaxed">${lesson.extraGoal}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-y2kWhite/85 border border-y2kLavender/80">
          <div class="font-y2k-heading font-bold text-y2kDeep mb-1">Bài học rút ra</div>
          <p class="text-y2kMuted leading-relaxed">${lesson.extraLesson}</p>
        </div>
      </div>
    </div>
  `;

  const sectionsHtml = lesson.sections
    .map(
      (sec, idx) => `
        <section class="y2k-reveal min-w-0 rounded-2xl border border-y2kLavender bg-y2kWhite/95 p-5 sm:p-7 shadow-y2kSoft">
          <div class="flex flex-wrap items-center gap-2.5 pb-3 mb-4 border-b border-y2kLavender/80">
            <span class="px-2.5 py-0.5 rounded-lg text-xs font-y2k-code font-bold bg-y2kLavender/60 text-y2kDeep">
              MỤC ${idx + 1}
            </span>
            <h2 class="font-y2k-heading text-lg sm:text-2xl font-bold text-y2kDeep">
              ${sec.heading}
            </h2>
          </div>
          <div class="text-sm sm:text-base text-y2kInk/90 leading-relaxed space-y-2">
            ${sec.bodyHtml}
          </div>
        </section>
      `
    )
    .join('');

  const prevLesson = LESSONS_DATA.find((item) => item.id === lesson.id - 1);
  const nextLesson = LESSONS_DATA.find((item) => item.id === lesson.id + 1);
  const footerNavHtml = `
    <div class="y2k-reveal flex flex-wrap items-center justify-between gap-3 pt-2">
      <div>
        ${
          prevLesson
            ? `<button type="button" onclick="openLessonDetail(${prevLesson.id})" class="px-4 py-2.5 rounded-xl bg-y2kWhite hover:bg-y2kPeach/50 text-y2kDeep border border-y2kLavender font-y2k-heading font-bold text-sm transition-colors cursor-pointer">← Bài ${prevLesson.id} (${prevLesson.code})</button>`
            : `<button type="button" onclick="showProjectsOverview()" class="px-4 py-2.5 rounded-xl bg-y2kWhite hover:bg-y2kPeach/50 text-y2kDeep border border-y2kLavender font-y2k-heading font-bold text-sm transition-colors cursor-pointer">← Danh sách 6 Bài</button>`
        }
      </div>
      <div>
        ${
          nextLesson
            ? `<button type="button" onclick="openLessonDetail(${nextLesson.id})" class="px-4 py-2.5 rounded-xl bg-y2kIris hover:bg-y2kDeep text-y2kWhite font-y2k-heading font-bold text-sm shadow-sm transition-colors cursor-pointer">Bài ${nextLesson.id} (${nextLesson.code}) →</button>`
            : `<button type="button" onclick="navigateTo('summary')" class="px-4 py-2.5 rounded-xl bg-y2kDeep hover:bg-y2kIris text-y2kWhite font-y2k-heading font-bold text-sm shadow-sm transition-colors cursor-pointer">Xem Trang Tổng kết →</button>`
        }
      </div>
    </div>
  `;

  document.getElementById('lesson-detail-content').innerHTML = `
    <div class="y2k-reveal rounded-3xl border-2 border-y2kLavender bg-gradient-to-br from-y2kPeach/45 via-y2kWhite to-y2kLavender/45 p-6 sm:p-8 shadow-y2kSoft">
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <span class="px-3 py-1 rounded-full text-xs font-y2k-code font-bold bg-y2kIris text-y2kWhite">
          ${lesson.code}
        </span>
        <span class="px-3 py-1 rounded-full text-xs font-y2k-code font-bold bg-y2kDeep text-y2kWhite">
          ${lesson.tag}
        </span>
        ${
          lesson.evidenceCount > 0
            ? `<span class="px-3 py-1 rounded-full text-xs font-y2k-code bg-y2kWhite/90 border border-y2kLavender text-y2kDeep">${lesson.evidenceCount} ảnh minh chứng thực tế</span>`
            : ''
        }
      </div>
      <h1 class="font-y2k-heading text-2xl sm:text-4xl font-bold text-y2kDeep">
        ${lesson.title}
      </h1>
      <p class="mt-2 text-sm sm:text-base text-y2kMuted font-medium">
        ${lesson.subtitle}
      </p>
      <div class="mt-4 flex flex-wrap items-center gap-2.5">
        ${googleDocBtnHtml}
        ${linksHtml}
      </div>
    </div>

    ${extraReflectHtml}

    <div class="space-y-5">
      ${sectionsHtml}
    </div>

    ${footerNavHtml}
  `;

  if (lesson.id === 2) {
    bai2FilterType = 'all';
    bai2SearchQuery = '';
    renderBai2Table();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(refreshReveals, 70);
}

function renderQuickSwitcher(activeId) {
  const container = document.getElementById('lesson-quick-switcher');
  container.innerHTML = LESSONS_DATA.map((item) => {
    const isActive = item.id === activeId;
    const cls = isActive
      ? 'px-3 py-1.5 rounded-xl text-xs font-y2k-code font-bold bg-y2kIris text-y2kWhite'
      : 'px-3 py-1.5 rounded-xl text-xs font-y2k-code font-bold bg-y2kWhite text-y2kDeep border border-y2kLavender hover:bg-y2kLavender/40 cursor-pointer';
    return `<button type="button" onclick="openLessonDetail(${item.id})" class="${cls}">Bài ${item.id}</button>`;
  }).join('');
}

function renderIntroPipeline() {
  const container = document.getElementById('intro-pipeline-grid');
  if (!container) return;
  container.innerHTML = LESSONS_DATA.map((lesson) => `
    <button
      type="button"
      onclick="navigateTo('projects', ${lesson.id})"
      class="text-left p-4 rounded-2xl border border-y2kLavender bg-gradient-to-br from-y2kWhite to-y2kPeach/25 hover:border-y2kIris hover:shadow-y2kSoft transition-all cursor-pointer group"
    >
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-y2k-code font-bold bg-y2kLavender/70 text-y2kDeep group-hover:bg-y2kIris group-hover:text-y2kWhite transition-colors">
          ${lesson.code}
        </span>
        <span class="text-xs font-y2k-code text-y2kIris font-bold">Mở Bài ${lesson.id} →</span>
      </div>
      <div class="font-y2k-heading font-bold text-sm sm:text-base text-y2kDeep mb-1">
        ${lesson.pipelineShort}
      </div>
      <div class="text-xs text-y2kMuted">
        Giá trị: ${lesson.pipelineValue}
      </div>
    </button>
  `).join('');
}

function renderProjectCards() {
  const grid = document.getElementById('project-cards-grid');
  grid.innerHTML = LESSONS_DATA.map((lesson) => {
    const firstSectionPreview = lesson.sections[0] ? lesson.sections[0].heading : '';
    const evidenceBadge =
      lesson.evidenceCount > 0
        ? `<span class="text-[11px] font-y2k-code px-2 py-0.5 rounded-md bg-y2kPeach/60 text-y2kDeep shrink-0">${lesson.evidenceCount} ảnh</span>`
        : `<span class="text-[11px] font-y2k-code px-2 py-0.5 rounded-md bg-y2kLavender/45 text-y2kDeep shrink-0">10 nguồn</span>`;

    return `
      <article
        onclick="openLessonDetail(${lesson.id})"
        class="y2k-reveal y2k-project-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between shadow-y2kSoft"
      >
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="y2k-num-badge px-3 py-1 rounded-xl text-xs font-y2k-code font-bold">
              BÀI 0${lesson.id} · ${lesson.code}
            </span>
            ${evidenceBadge}
          </div>

          <h2 class="font-y2k-heading text-xl font-bold text-y2kDeep leading-snug mb-2">
            ${lesson.title}
          </h2>

          <p class="text-xs sm:text-sm text-y2kMuted line-clamp-3 leading-relaxed mb-3">
            ${lesson.subtitle}
          </p>

          <div class="text-[11px] font-y2k-code text-y2kIris font-bold">
            ${lesson.tag}
          </div>
        </div>

        <div class="mt-5 pt-4 border-t border-y2kLavender/80 flex items-center justify-between text-xs font-y2k-code font-bold text-y2kIris">
          <span class="truncate pr-2">${firstSectionPreview}</span>
          <span class="y2k-arrow shrink-0 text-y2kDeep">Mở bài →</span>
        </div>
      </article>
    `;
  }).join('');
}

/* =========================================================
   BÀI 2 INTERACTIVE SOURCE FILTER & SEARCH
   ========================================================= */
function filterBai2(type, btnEl) {
  bai2FilterType = type;
  document.querySelectorAll('.b2-filter-btn').forEach((btn) => {
    btn.className =
      'b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kWhite text-y2kDeep border border-y2kLavender cursor-pointer';
  });
  if (btnEl) {
    btnEl.className =
      'b2-filter-btn px-2.5 py-1 rounded-lg text-xs font-y2k-code font-bold bg-y2kIris text-y2kWhite cursor-pointer';
  }
  renderBai2Table();
}

function searchBai2(val) {
  bai2SearchQuery = (val || '').trim().toLowerCase();
  renderBai2Table();
}

function renderBai2Table() {
  const tbody = document.getElementById('b2-sources-tbody');
  if (!tbody) return;

  const filtered = BAI2_SOURCES.filter((item) => {
    const matchType = bai2FilterType === 'all' || item.type === bai2FilterType;
    const haystack = `${item.title} ${item.paper} ${item.typeLabel} ${item.authorsOrg} ${item.method} ${item.rank}`.toLowerCase();
    const matchSearch = !bai2SearchQuery || haystack.includes(bai2SearchQuery);
    return matchType && matchSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="p-6 text-center text-y2kMuted font-y2k-code text-xs">
          Không tìm thấy tài liệu phù hợp với bộ lọc hiện tại.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map((s) => {
      const rankColor = s.rankGroup === 'Rất cao' ? 'text-y2kDeep' : 'text-y2kIris';
      return `
        <tr>
          <td class="p-2.5 font-bold">${s.stt}</td>
          <td class="p-2.5"><strong>${s.title}</strong><br/><em>${s.paper}</em></td>
          <td class="p-2.5">${s.typeLabel}</td>
          <td class="p-2.5">${s.authorsOrg}</td>
          <td class="p-2.5">${s.method}</td>
          <td class="p-2.5">${s.citations}</td>
          <td class="p-2.5">${s.prosCons}</td>
          <td class="p-2.5 font-bold ${rankColor}">${s.rank}</td>
        </tr>
      `;
    })
    .join('');
}

/* =========================================================
   CLIPBOARD COPY FOR PROMPTS
   ========================================================= */
function copyPromptText(elementId, btnEl) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const text = el.textContent || el.innerText;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showCopied(btnEl));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showCopied(btnEl);
  }
}

function showCopied(btnEl) {
  if (!btnEl) return;
  const orig = btnEl.textContent;
  btnEl.textContent = '✓ Đã sao chép';
  setTimeout(() => {
    btnEl.textContent = orig;
  }, 1600);
}

/* =========================================================
   LIGHTBOX MODAL FOR SCREENSHOTS & INFOGRAPHIC
   ========================================================= */
function openLightbox(src, caption) {
  const modal = document.getElementById('lightbox-modal');
  const figures = Array.from(document.querySelectorAll('#lesson-detail-content .evidence-figure'));
  lightboxItems = figures.map((figEl) => {
    const imgEl = figEl.querySelector('img');
    return {
      src: imgEl.getAttribute('src'),
      caption: imgEl.getAttribute('alt') || 'Minh chứng'
    };
  });

  lightboxIndex = lightboxItems.findIndex((it) => it.src === src);
  if (lightboxIndex < 0) {
    lightboxItems = [{ src, caption }];
    lightboxIndex = 0;
  }

  updateLightboxView();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function updateLightboxView() {
  const item = lightboxItems[lightboxIndex];
  if (!item) return;
  document.getElementById('lightbox-img').src = item.src;
  document.getElementById('lightbox-img').alt = item.caption;
  document.getElementById('lightbox-caption').textContent = `[${lightboxIndex + 1}/${lightboxItems.length}] ${item.caption}`;
}

function stepLightbox(delta) {
  if (!lightboxItems.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  updateLightboxView();
}

function closeLightbox() {
  document.getElementById('lightbox-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('lightbox-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});

document.addEventListener('click', (e) => {
  const modal = document.getElementById('lightbox-modal');
  if (e.target === modal) {
    closeLightbox();
  }
});

/* =========================================================
   MOBILE MENU & SCROLL REVEAL
   ========================================================= */
function toggleMobileMenu(forceState = null) {
  const menu = document.getElementById('mobile-menu');
  if (!menu) return;
  if (typeof forceState === 'boolean') {
    menu.classList.toggle('hidden', !forceState);
  } else {
    menu.classList.toggle('hidden');
  }
}

function initScrollReveal() {
  if (revealObserver) {
    revealObserver.disconnect();
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.06,
      rootMargin: '0px 0px -24px 0px',
    }
  );
  refreshReveals();
}

function refreshReveals() {
  const targets = document.querySelectorAll('.y2k-reveal');
  targets.forEach((el, index) => {
    if (el.classList.contains('is-visible')) return;
    el.style.transitionDelay = `${Math.min((index % 6) * 55, 280)}ms`;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      el.classList.add('is-visible');
    } else if (revealObserver) {
      revealObserver.observe(el);
    }
  });
}

function handleHashRoute() {
  const raw = (window.location.hash || '#intro').replace(/^#/, '');
  if (raw.startsWith('projects/')) {
    const id = parseInt(raw.split('/')[1], 10);
    if (!Number.isNaN(id)) {
      navigateTo('projects', id, false);
      return;
    }
  }
  if (raw === 'projects' || raw === 'summary' || raw === 'intro') {
    navigateTo(raw, null, false);
  } else {
    navigateTo('intro', null, false);
  }
}

/* =========================================================
   INITIALIZATION
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderIntroPipeline();
  initScrollReveal();
  handleHashRoute();
  window.addEventListener('hashchange', handleHashRoute);
});
