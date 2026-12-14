(function () {
  const words = window.MVCOS_WORDS || [];
  const meta = window.MVCOS_DECK_META || {
    title: 'MVCOS 31–60 核心單字',
    storageKey: 'mvcos-31-60-student-progress-v1',
    totalTargetWords: 30,
    overview51_60: 'assets/images/overview/51-60-overview.webp',
    segments: []
  };

  const PRONUNCIATION_OVERRIDES = {
    cation: 'cat-eye-on'
  };

  const STORAGE_KEY = meta.storageKey;
  let saved = { mastered: [], lastSlide: '', rate: 0.9 };
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (parsed && typeof parsed === 'object') {
      saved = {
        mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
        lastSlide: typeof parsed.lastSlide === 'string' ? parsed.lastSlide : '',
        rate: parsed.rate === 0.7 ? 0.7 : 0.9
      };
    }
  } catch (_) {}

  const mastered = new Set(saved.mastered);
  let speechRate = saved.rate;

  const slidesContainer = document.getElementById('slides');
  const progressFill = document.getElementById('progress');
  const currentPageEl = document.getElementById('current-page');
  const totalPagesEl = document.getElementById('total-pages');
  const masteryStatusEl = document.getElementById('mastery-status');
  const speedBtn = document.getElementById('btn-speed');
  const gridModal = document.getElementById('grid-modal');
  const gridContainer = document.getElementById('grid-container');
  const gridSearchInput = document.getElementById('grid-search');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const toastEl = document.getElementById('study-toast');

  let toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1400);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRoleTag(role) {
    const raw = String(role || '');
    if (raw.includes('prefix')) return '字首';
    if (raw.includes('root')) return '字根';
    if (raw.includes('suffix')) return '字尾';
    return raw;
  }

  function formatStory(story) {
    const safe = escapeHtml(story || '');
    return safe.replace(/([a-zA-Z\-]+(?:\s*\/\s*[a-zA-Z\-]+)*)/g, '<strong>$1</strong>');
  }

  function getWordsByRange(minOrder, maxOrder) {
    return words.filter((w) => w.order >= minOrder && w.order <= maxOrder);
  }

  function countMasteredInRange(minOrder, maxOrder) {
    return getWordsByRange(minOrder, maxOrder).filter((w) => mastered.has(w.id)).length;
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mastered: Array.from(mastered),
          lastSlide: saved.lastSlide || '',
          rate: speechRate
        })
      );
    } catch (_) {}
    updateMasteryDisplay();
  }

  function updateMasteryDisplay() {
    if (masteryStatusEl) {
      masteryStatusEl.textContent = `已學會 ${mastered.size} / ${meta.totalTargetWords}`;
    }
    const seg31 = document.getElementById('seg-progress-31-40');
    const seg41 = document.getElementById('seg-progress-41-50');
    const seg51 = document.getElementById('seg-progress-51-60');
    if (seg31) seg31.textContent = `已學會 ${countMasteredInRange(31, 40)} / 10`;
    if (seg41) seg41.textContent = `已學會 ${countMasteredInRange(41, 50)} / 10`;
    if (seg51) seg51.textContent = `已學會 ${countMasteredInRange(51, 60)} / 10`;

    gridContainer.querySelectorAll('.grid-item[data-word-id]').forEach((item) => {
      const wid = item.getAttribute('data-word-id');
      item.classList.toggle('is-mastered', mastered.has(wid));
    });
  }

  // ── Build Slides ──────────────────────────────────────────────────────────
  function buildCoverSlide() {
    return `
      <section class="slide slide-cover is-active" id="cover" data-overview-num="TOP" data-overview-label="封面導覽">
        <div class="cover-badge">完整 30 字自學版｜31–50 完整收錄 ＋ 51–60 新單元（dissolve – president）</div>
        <h1 class="cover-title">MVCOS <em>31–60</em> 核心單字</h1>
        <p class="cover-sub">字根字族學生自學網站：分段直跳、看圖回想、字族詳解收合切換與分段語音跟讀</p>
        <div class="cover-tags">
          <span class="cover-tag">三段直達</span>
          <span class="cover-tag">字族預設收合</span>
          <span class="cover-tag">看圖回想</span>
          <span class="cover-tag">語速 0.9x / 0.7x</span>
        </div>
        <div class="cover-segments">
          <button type="button" class="segment-card" data-goto="word-31">
            <span class="segment-range">31–40</span>
            <span class="segment-title">第一段核心字（accept – interact）</span>
            <span class="segment-progress" id="seg-progress-31-40">已學會 0 / 10</span>
          </button>
          <button type="button" class="segment-card" data-goto="word-41">
            <span class="segment-range">41–50</span>
            <span class="segment-title">第二段核心字（encourage – involve）</span>
            <span class="segment-progress" id="seg-progress-41-50">已學會 0 / 10</span>
          </button>
          <button type="button" class="segment-card is-new" data-goto="overview-51-60">
            <span class="segment-range">51–60 NEW</span>
            <span class="segment-title">第三段新單元（5×2 總圖 ＋ dissolve – president）</span>
            <span class="segment-progress" id="seg-progress-51-60">已學會 0 / 10</span>
          </button>
        </div>
        <div class="cover-quick-links">
          <button type="button" class="quick-pill" data-goto="word-50">🔗 50 → 51 銜接</button>
          <button type="button" class="quick-pill" data-goto="word-59">⚡ #59 current 多義</button>
          <button type="button" class="quick-pill" data-goto="review-51-60">🧠 51–60 看圖回想</button>
          <button type="button" class="quick-pill" data-goto="wordlist">🔊 31–60 分段發音總表</button>
        </div>
        <div class="cover-hint">快捷鍵：[Space] / [←][→] 翻頁 ｜ [O] 全頁總覽與搜尋 ｜ [F] 全螢幕</div>
      </section>
    `;
  }

  function buildOverview51_60Slide() {
    const pills = (meta.planned51_60 || [])
      .map((item) => {
        if (item.ready) {
          return `<button type="button" class="overview-word-pill is-ready" data-goto="word-${item.order}"><span>#${item.order} ${escapeHtml(item.word)}</span><span class="pill-tag">前往學習</span></button>`;
        }
        return `<button type="button" class="overview-word-pill is-planned" disabled title="即將加入"><span>#${item.order} ${escapeHtml(item.word)}</span><span class="pill-tag">待擴充</span></button>`;
      })
      .join('');

    return `
      <section class="slide slide-overview-img" id="overview-51-60" data-overview-num="51–60" data-overview-label="51–60 5×2 總圖">
        <div class="overview-header">
          <div>
            <h2>51–60 核心字根總覽（5×2 總圖）</h2>
            <p>先看整體畫面與字根動作，再點擊下方任一單字進入學習（點圖可放大）</p>
          </div>
          <button type="button" class="btn-primary" data-goto="word-51">開始 #51 dissolve ▶</button>
        </div>
        <div class="overview-poster-wrap">
          <img src="${escapeHtml(meta.overview51_60)}" alt="51–60 核心字根總覽 5×2 總圖" class="study-image zoomable-img" loading="lazy" title="點擊放大總覽圖">
        </div>
        <div class="overview-pills">${pills}</div>
      </section>
    `;
  }

  function buildWordSlide(word) {
    const visibleMorphemes = (word.morphemes || []).filter(
      (m) => m.meaning !== '本字無明顯字尾' && m.meaning !== '本字無明顯字首'
    );

    const rootChipsHtml = visibleMorphemes
      .map((m, idx) => {
        const meaningText = m.meaning || '';
        const chip = `
          <div class="root-chip">
            <span class="root-chip-role">${escapeHtml(formatRoleTag(m.role))}</span>
            <span class="root-chip-en">${escapeHtml(m.form)}</span>
            <span class="root-chip-zh">${escapeHtml(meaningText)}</span>
          </div>
        `;
        return idx < visibleMorphemes.length - 1 ? `${chip}<div class="root-sep">+</div>` : chip;
      })
      .join('');

    const memoryHtml = word.story
      ? `<div class="word-memory">${formatStory(word.story)}</div>`
      : '';

    const exampleHtml = word.exampleEn
      ? `
        <div class="word-example">
          <div class="word-example-top">
            <div class="word-example-en">${escapeHtml(word.exampleEn)}</div>
            <button type="button" class="audio-btn is-compact" data-word="${escapeHtml(word.exampleEn)}" aria-label="播放例句英文發音" title="播放例句">🔊</button>
          </div>
          ${word.exampleZh ? `<div class="word-example-zh">${escapeHtml(word.exampleZh)}</div>` : ''}
        </div>
      `
      : '';

    const collocsHtml =
      word.collocations && word.collocations.length
        ? `<div class="word-collocations">${word.collocations
            .map((c) => `<span class="colloc-chip">${escapeHtml(c)}</span>`)
            .join('')}</div>`
        : '';

    const tipHtml = word.tip ? `<div class="word-tip">${escapeHtml(word.tip)}</div>` : '';

    const coreWords = (word.coreImage && word.coreImage.words) || word.familyWords || [];
    const extList = word.extensionImages || [];

    const tabsHtml = [
      `<button type="button" class="image-tab active" data-src="${escapeHtml(word.coreImage ? word.coreImage.src : '')}" data-alt="${escapeHtml(word.word)}｜核心圖" data-words='${escapeHtml(JSON.stringify(coreWords))}'>核心圖</button>`,
      ...extList.map((ext, i) => {
        const tabWords = ext.words || word.familyWords || [];
        return `<button type="button" class="image-tab" data-src="${escapeHtml(ext.src)}" data-alt="${escapeHtml(word.word)}｜${escapeHtml(ext.label || `字族圖 ${i + 1}`)}" data-words='${escapeHtml(JSON.stringify(tabWords))}'>${escapeHtml(ext.label || `字族圖 ${i + 1}`)}</button>`;
      })
    ].join('');

    const initialFamilyWords = coreWords
      .map(
        (fw) =>
          `<button type="button" class="family-word" data-word="${escapeHtml(fw)}" aria-label="播放 ${escapeHtml(fw)} 的英文發音">${escapeHtml(fw)}</button>`
      )
      .join('');

    const collapsedByDefault = Boolean(word.detailCollapsedByDefault);
    const toggleBtnHtml = collapsedByDefault
      ? `<button type="button" class="detail-toggle-btn" aria-expanded="false">📖 展開字族詳解（延伸圖與發音）</button>`
      : '';

    return `
      <section class="slide slide-word" id="${escapeHtml(word.id)}" data-word-id="${escapeHtml(word.id)}" data-overview-num="${word.order}" data-overview-label="${escapeHtml(word.word)}" data-collapsed-default="${collapsedByDefault}">
        <div class="word-panel">
          <div class="word-num">WORD ${word.order} / 60</div>
          <div class="word-heading-row">
            <div class="word-en">
              <span>${escapeHtml(word.word)}</span>
              <button class="audio-btn" data-word="${escapeHtml(word.word)}" type="button" aria-label="播放 ${escapeHtml(word.word)} 的英文發音" title="播放 ${escapeHtml(word.word)}">🔊</button>
              <span class="word-pos">${escapeHtml(word.partOfSpeech || '')}</span>
            </div>
          </div>
          <div class="word-zh">${escapeHtml(word.meaningZh)}</div>
          <div class="word-roots">${rootChipsHtml}</div>
          ${memoryHtml}
          ${exampleHtml}
          ${collocsHtml}
          ${tipHtml}
          <div class="study-controls">
            <div class="word-divider"></div>
            ${toggleBtnHtml}
            <div class="detail-drawer ${collapsedByDefault ? 'is-collapsed' : ''}">
              <div class="study-label">切換學習圖片</div>
              <div class="image-tabs">${tabsHtml}</div>
              <div class="family-panel">
                <div class="family-heading"><strong>字族發音練習</strong><span>依目前圖片顯示字族</span></div>
                <div class="family-words">${initialFamilyWords}</div>
              </div>
            </div>
            <button type="button" class="mastery-btn">標記為已學會</button>
          </div>
        </div>
        <div class="word-image">
          <img src="${escapeHtml(word.coreImage ? word.coreImage.src : '')}" alt="${escapeHtml(word.word)}｜核心圖" class="study-image zoomable-img" loading="lazy" title="點擊放大目前圖片">
        </div>
      </section>
    `;
  }

  function buildRecallSlide(segment) {
    const segWords = getWordsByRange(segment.range[0], segment.range[1]);
    const cardsHtml = segWords
      .map((w) => {
        const clueChips = (w.morphemes || [])
          .filter((m) => m.meaning !== '本字無明顯字尾' && m.meaning !== '本字無明顯字首')
          .map((m) => `<span class="recall-clue-chip">${escapeHtml(m.form)}</span>`)
          .join('');
        return `
          <article class="recall-card" data-word-id="${escapeHtml(w.id)}">
            <div class="recall-img-wrap zoomable-wrap" title="先看圖回想，點擊圖片可放大">
              <img src="${escapeHtml(w.coreImage ? w.coreImage.src : '')}" alt="看圖回想 #${w.order}" loading="lazy">
              <div class="recall-mask">
                <span class="recall-mask-num">#${w.order}</span>
                <span class="recall-mask-hint">先看畫面猜單字</span>
              </div>
            </div>
            <div class="recall-body">
              <div class="recall-clues">${clueChips}</div>
              <div class="recall-answer-box">
                <div>
                  <div class="recall-ans-en">${escapeHtml(w.word)} <span class="word-pos">${escapeHtml(w.partOfSpeech || '')}</span></div>
                  <div class="recall-ans-zh">${escapeHtml(w.meaningZh)}</div>
                </div>
                <button type="button" class="audio-btn is-compact" data-word="${escapeHtml(w.word)}" aria-label="播放 ${escapeHtml(w.word)} 發音">🔊</button>
              </div>
              <div class="recall-actions">
                <button type="button" class="btn-primary recall-reveal-btn">揭曉答案</button>
                <button type="button" class="btn-secondary" data-goto="${escapeHtml(w.id)}">↩ 跳回原卡</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    return `
      <section class="slide slide-recall" id="${escapeHtml(segment.reviewId)}" data-overview-num="回想" data-overview-label="${escapeHtml(segment.label)} 看圖回想">
        <div class="recall-header">
          <div>
            <h2>${escapeHtml(segment.label)} 看圖回想練習</h2>
            <p>先遮住頂部答案看圖與字根提示回想，再點「揭曉答案」對照並聽發音</p>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn-secondary recall-toggle-all">全部揭曉</button>
            <button type="button" class="btn-primary" data-goto="wordlist">前往發音總表 ▶</button>
          </div>
        </div>
        <div class="recall-grid">${cardsHtml}</div>
      </section>
    `;
  }

  function buildWordlistSlide() {
    const rowsHtml = words
      .map(
        (w) => `
          <div class="final-word-item" data-id="${escapeHtml(w.id)}" data-order="${w.order}">
            <span class="final-word-num">${w.order}</span>
            <button type="button" class="final-word-en" data-goto="${escapeHtml(w.id)}" title="跳到 #${w.order} ${escapeHtml(w.word)} 單字卡">${escapeHtml(w.word)}</button>
            <button class="audio-btn is-compact final-audio" data-word="${escapeHtml(w.word)}" type="button" aria-label="播放 ${escapeHtml(w.word)} 的英文發音">🔊</button>
            <span class="final-word-pos">${escapeHtml(w.partOfSpeech || '')}</span>
            <span class="final-word-zh">${escapeHtml(w.meaningZh)}</span>
          </div>
        `
      )
      .join('');

    return `
      <section class="slide slide-review" id="wordlist" data-overview-num="END" data-overview-label="31–60 發音總表">
        <div class="wordlist-shell">
          <div class="wordlist-top">
            <div class="wordlist-title-row">
              <div>
                <h2>31–60 核心單字分段發音總表</h2>
                <div class="wordlist-sub">點擊英文單字可跳回該卡；支援分段篩選、分段全聽與隱藏中文自我測驗</div>
              </div>
            </div>
            <div class="wordlist-controls">
              <div class="wordlist-tabs" role="tablist" aria-label="篩選區段">
                <button type="button" class="image-tab active" data-seg="all">全部 (${words.length})</button>
                <button type="button" class="image-tab" data-seg="31-40">31–40</button>
                <button type="button" class="image-tab" data-seg="41-50">41–50</button>
                <button type="button" class="image-tab" data-seg="51-60">51–60</button>
              </div>
              <div class="wordlist-actions">
                <button type="button" class="btn-secondary" id="toggle-zh">隱藏中文</button>
                <button type="button" class="btn-primary" id="play-all">🔊 全聽目前區段</button>
              </div>
            </div>
          </div>
          <div class="final-list">${rowsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderDeck() {
    const seg31_40 = meta.segments[0];
    const seg41_50 = meta.segments[1];
    const seg51_60 = meta.segments[2];

    const html = [
      buildCoverSlide(),
      ...getWordsByRange(31, 40).map(buildWordSlide),
      buildRecallSlide(seg31_40),
      ...getWordsByRange(41, 50).map(buildWordSlide),
      buildRecallSlide(seg41_50),
      buildOverview51_60Slide(),
      ...getWordsByRange(51, 60).map(buildWordSlide),
      buildRecallSlide(seg51_60),
      buildWordlistSlide()
    ].join('');

    slidesContainer.innerHTML = html;
  }

  renderDeck();

  // ── Slide Navigation & Hash Routing ───────────────────────────────────────
  const slides = Array.from(slidesContainer.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentSlide = 0;

  if (totalPagesEl) totalPagesEl.textContent = String(totalSlides);

  function buildOverviewModalItems() {
    gridContainer.innerHTML = slides
      .map((s) => {
        const num = s.getAttribute('data-overview-num') || '';
        const label = s.getAttribute('data-overview-label') || s.id;
        const wordId = s.getAttribute('data-word-id') || '';
        return `
          <button type="button" class="grid-item" data-target="${escapeHtml(s.id)}" ${wordId ? `data-word-id="${escapeHtml(wordId)}"` : ''} data-search="${escapeHtml(`${num} ${label} ${s.id}`.toLowerCase())}">
            <span class="grid-num">${escapeHtml(num)}</span>
            <span>${escapeHtml(label)}</span>
          </button>
        `;
      })
      .join('');
  }
  buildOverviewModalItems();

  let playAllQueue = [];
  let isPlayingQueue = false;

  function stopAllAudio() {
    playAllQueue = [];
    isPlayingQueue = false;
    const playAllBtn = document.getElementById('play-all');
    if (playAllBtn) playAllBtn.textContent = '🔊 全聽目前區段';
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    document.querySelectorAll('.is-speaking').forEach((el) => el.classList.remove('is-speaking'));
  }

  function updateProgressUI() {
    if (progressFill) {
      progressFill.style.width = ((currentSlide + 1) / totalSlides) * 100 + '%';
    }
    if (currentPageEl) {
      currentPageEl.textContent = String(currentSlide + 1);
    }
    const activeId = slides[currentSlide].id;
    gridContainer.querySelectorAll('.grid-item').forEach((item) => {
      item.classList.toggle('is-active-slide', item.getAttribute('data-target') === activeId);
    });
  }

  function gotoSlide(index, { updateHash = true } = {}) {
    if (index < 0 || index >= totalSlides) return;
    if (index === currentSlide && slides[currentSlide].classList.contains('is-active')) return;

    stopAllAudio();

    const prevIndex = currentSlide;
    slides[prevIndex].classList.remove('is-active');
    slides[prevIndex].classList.add(index > prevIndex ? 'is-prev' : 'is-next');
    setTimeout(() => {
      slides.forEach((s, idx) => {
        if (idx !== currentSlide) s.classList.remove('is-prev', 'is-next');
      });
    }, 320);

    currentSlide = index;
    slides[currentSlide].classList.remove('is-prev', 'is-next');
    slides[currentSlide].classList.add('is-active');

    const activeId = slides[currentSlide].id;
    saved.lastSlide = activeId;
    saveState();
    updateProgressUI();

    if (updateHash && activeId) {
      try {
        history.replaceState(null, '', `#${activeId}`);
      } catch (_) {}
    }
  }

  function gotoId(id, options) {
    const idx = slides.findIndex((s) => s.id === id);
    if (idx !== -1) gotoSlide(idx, options);
  }

  document.getElementById('btn-prev').onclick = () => gotoSlide(currentSlide - 1);
  document.getElementById('btn-next').onclick = () => gotoSlide(currentSlide + 1);

  // ── WebTTS Speech Engine (iOS/Chrome/Safari Safe) ─────────────────────────
  function chooseVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.name && v.name.includes('Google US English')) ||
      voices.find((v) => v.lang && /^en-US/i.test(v.lang)) ||
      voices.find((v) => v.lang && /^en/i.test(v.lang)) ||
      null
    );
  }

  if ('speechSynthesis' in window && speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = chooseVoice;
  }

  function sanitizeSpokenText(rawText) {
    return String(rawText || '')
      .replace(/🔊/g, '')
      .replace(/\([a-zA-Z.\s/]+\)/g, '')
      .trim();
  }

  window.speakEnglish = function (wordOrText, button, event) {
    if (event) event.stopPropagation();
    if (!('speechSynthesis' in window)) {
      showToast('此瀏覽器不支援語音播放');
      return;
    }

    stopAllAudio();

    const raw = (button && button.getAttribute('data-word')) || wordOrText;
    const targetText = sanitizeSpokenText(raw);
    if (!targetText) return;

    const spokenText = PRONUNCIATION_OVERRIDES[targetText.toLowerCase()] || targetText;
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = 'en-US';
    utterance.rate = speechRate;
    utterance.pitch = 1;
    const voice = chooseVoice();
    if (voice) utterance.voice = voice;

    if (button) {
      button.classList.add('is-speaking');
      utterance.onend = utterance.onerror = () => button.classList.remove('is-speaking');
    }

    speechSynthesis.speak(utterance);
  };

  function updateSpeedButton() {
    if (speedBtn) {
      speedBtn.textContent = `語速 ${speechRate}x`;
    }
  }
  updateSpeedButton();

  if (speedBtn) {
    speedBtn.onclick = () => {
      speechRate = speechRate === 0.9 ? 0.7 : 0.9;
      updateSpeedButton();
      saveState();
      showToast(`語音速度已切換為 ${speechRate}x`);
    };
  }

  // ── Event Delegation inside Slides ────────────────────────────────────────
  function renderFamilyButtons(panelEl, wordList) {
    const container = panelEl.querySelector('.family-words');
    if (!container) return;
    container.innerHTML = (wordList || [])
      .map(
        (fw) =>
          `<button type="button" class="family-word" data-word="${escapeHtml(fw)}" aria-label="播放 ${escapeHtml(fw)} 的英文發音">${escapeHtml(fw)}</button>`
      )
      .join('');
  }

  function switchWordTab(slideEl, tabBtn) {
    const tabs = slideEl.querySelectorAll('.image-tab');
    const img = slideEl.querySelector('.word-image img.study-image');
    const panelEl = slideEl.querySelector('.family-panel');
    tabs.forEach((b) => b.classList.remove('active'));
    tabBtn.classList.add('active');

    const newSrc = tabBtn.getAttribute('data-src');
    const newAlt = tabBtn.getAttribute('data-alt') || '';
    if (img && newSrc) {
      img.classList.add('is-changing');
      setTimeout(() => {
        img.src = newSrc;
        if (newAlt) img.alt = newAlt;
        img.classList.remove('is-changing');
      }, 75);
    }

    try {
      const list = JSON.parse(tabBtn.getAttribute('data-words') || '[]');
      if (panelEl && Array.isArray(list) && list.length) {
        renderFamilyButtons(panelEl, list);
      }
    } catch (_) {}
  }

  slidesContainer.addEventListener('click', (e) => {
    const audioBtn = e.target.closest('.audio-btn, .family-word');
    if (audioBtn) {
      speakEnglish(audioBtn.getAttribute('data-word') || audioBtn.textContent, audioBtn, e);
      return;
    }

    const gotoBtn = e.target.closest('[data-goto]');
    if (gotoBtn) {
      gotoId(gotoBtn.getAttribute('data-goto'));
      return;
    }

    const tabBtn = e.target.closest('.slide-word .image-tab');
    if (tabBtn) {
      const slideEl = tabBtn.closest('.slide-word');
      if (slideEl) switchWordTab(slideEl, tabBtn);
      return;
    }

    const detailToggleBtn = e.target.closest('.detail-toggle-btn');
    if (detailToggleBtn) {
      const slideEl = detailToggleBtn.closest('.slide-word');
      const drawer = slideEl && slideEl.querySelector('.detail-drawer');
      if (!drawer) return;
      const willExpand = drawer.classList.contains('is-collapsed');
      drawer.classList.toggle('is-collapsed', !willExpand);
      detailToggleBtn.setAttribute('aria-expanded', willExpand ? 'true' : 'false');
      detailToggleBtn.textContent = willExpand
        ? '▲ 收合字族詳解（回到核心圖）'
        : '📖 展開字族詳解（延伸圖與發音）';

      const tabs = slideEl.querySelectorAll('.image-tab');
      if (willExpand && tabs.length > 1) {
        switchWordTab(slideEl, tabs[1]);
      } else if (!willExpand && tabs.length > 0) {
        switchWordTab(slideEl, tabs[0]);
      }
      return;
    }

    const masteryBtn = e.target.closest('.mastery-btn');
    if (masteryBtn) {
      const slideEl = masteryBtn.closest('.slide-word');
      if (!slideEl) return;
      const wid = slideEl.id;
      if (mastered.has(wid)) mastered.delete(wid);
      else mastered.add(wid);
      const done = mastered.has(wid);
      masteryBtn.classList.toggle('done', done);
      masteryBtn.textContent = done ? '✓ 已學會（點擊取消）' : '標記為已學會';
      saveState();
      showToast(done ? `${wid.replace('word-', '#')} 已標記學會` : `${wid.replace('word-', '#')} 已取消標記`);
      return;
    }

    const recallRevealBtn = e.target.closest('.recall-reveal-btn');
    if (recallRevealBtn) {
      const card = recallRevealBtn.closest('.recall-card');
      if (!card) return;
      const revealed = card.classList.toggle('is-revealed');
      recallRevealBtn.textContent = revealed ? '重新遮住' : '揭曉答案';
      return;
    }

    const recallToggleAllBtn = e.target.closest('.recall-toggle-all');
    if (recallToggleAllBtn) {
      const slideEl = recallToggleAllBtn.closest('.slide-recall');
      const cards = Array.from(slideEl.querySelectorAll('.recall-card'));
      const anyHidden = cards.some((c) => !c.classList.contains('is-revealed'));
      cards.forEach((c) => {
        c.classList.toggle('is-revealed', anyHidden);
        const btn = c.querySelector('.recall-reveal-btn');
        if (btn) btn.textContent = anyHidden ? '重新遮住' : '揭曉答案';
      });
      recallToggleAllBtn.textContent = anyHidden ? '全部重遮' : '全部揭曉';
      return;
    }

    const zoomImg = e.target.closest('img.zoomable-img');
    if (zoomImg) {
      lightboxImg.src = zoomImg.src;
      lightboxImg.alt = zoomImg.alt || '放大檢視';
      lightbox.classList.add('open');
      return;
    }

    const recallWrap = e.target.closest('.recall-img-wrap');
    if (recallWrap) {
      const img = recallWrap.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '看圖回想放大';
        lightbox.classList.add('open');
      }
    }
  });

  // Initialize Mastery button labels from saved progress
  document.querySelectorAll('.slide-word').forEach((slideEl) => {
    const btn = slideEl.querySelector('.mastery-btn');
    if (!btn) return;
    const done = mastered.has(slideEl.id);
    btn.classList.toggle('done', done);
    btn.textContent = done ? '✓ 已學會（點擊取消）' : '標記為已學會';
  });

  // ── Wordlist Segmented Filtering & Sequential Playback ────────────────────
  let activeWordlistSeg = 'all';
  const wordlistSlide = document.getElementById('wordlist');
  if (wordlistSlide) {
    const segTabs = wordlistSlide.querySelectorAll('.wordlist-tabs .image-tab');
    const wordItems = Array.from(wordlistSlide.querySelectorAll('.final-word-item'));
    const toggleZhBtn = document.getElementById('toggle-zh');
    const playAllBtn = document.getElementById('play-all');

    function matchesSeg(order, seg) {
      if (seg === 'all') return true;
      if (seg === '31-40') return order >= 31 && order <= 40;
      if (seg === '41-50') return order >= 41 && order <= 50;
      if (seg === '51-60') return order >= 51 && order <= 60;
      return true;
    }

    segTabs.forEach((tab) => {
      tab.onclick = () => {
        stopAllAudio();
        activeWordlistSeg = tab.getAttribute('data-seg') || 'all';
        segTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        wordItems.forEach((item) => {
          const order = Number(item.getAttribute('data-order'));
          item.classList.toggle('is-hidden', !matchesSeg(order, activeWordlistSeg));
        });
      };
    });

    if (toggleZhBtn) {
      let zhHidden = false;
      toggleZhBtn.onclick = () => {
        zhHidden = !zhHidden;
        wordlistSlide.querySelectorAll('.final-word-zh').forEach((el) => {
          el.classList.toggle('is-zh-hidden', zhHidden);
        });
        toggleZhBtn.textContent = zhHidden ? '顯示中文' : '隱藏中文';
      };
    }

    function playNextInQueue() {
      if (!isPlayingQueue || playAllQueue.length === 0) {
        isPlayingQueue = false;
        if (playAllBtn) playAllBtn.textContent = '🔊 全聽目前區段';
        return;
      }
      const nextWord = playAllQueue.shift();
      const spoken = PRONUNCIATION_OVERRIDES[nextWord.toLowerCase()] || nextWord;
      const u = new SpeechSynthesisUtterance(spoken);
      u.lang = 'en-US';
      u.rate = speechRate;
      const v = chooseVoice();
      if (v) u.voice = v;
      u.onend = u.onerror = () => {
        if (isPlayingQueue) playNextInQueue();
      };
      speechSynthesis.speak(u);
    }

    if (playAllBtn) {
      playAllBtn.onclick = () => {
        if (isPlayingQueue) {
          stopAllAudio();
          return;
        }
        if (!('speechSynthesis' in window)) {
          showToast('此瀏覽器不支援語音播放');
          return;
        }
        speechSynthesis.cancel();
        playAllQueue = wordItems
          .filter((item) => !item.classList.contains('is-hidden'))
          .map((item) => sanitizeSpokenText(item.querySelector('.final-word-en').textContent));
        if (!playAllQueue.length) return;
        isPlayingQueue = true;
        playAllBtn.textContent = '⏹ 停止播放';
        playNextInQueue();
      };
    }
  }

  // ── Lightbox ──────────────────────────────────────────────────────────────
  function closeLightbox() {
    lightbox.classList.remove('open');
  }
  lightbox.onclick = (e) => {
    if (e.target === lightbox || e.target.id === 'lightbox-close' || e.target === lightboxImg) {
      closeLightbox();
    }
  };

  // ── Overview Modal + Search ───────────────────────────────────────────────
  function openGridModal() {
    gridModal.classList.add('open');
    if (gridSearchInput) {
      gridSearchInput.value = '';
      filterGridItems('');
      setTimeout(() => gridSearchInput.focus(), 50);
    }
  }

  function closeGridModal() {
    gridModal.classList.remove('open');
  }

  function filterGridItems(query) {
    const q = (query || '').trim().toLowerCase();
    gridContainer.querySelectorAll('.grid-item').forEach((item) => {
      const hay = item.getAttribute('data-search') || '';
      item.classList.toggle('is-hidden', Boolean(q) && !hay.includes(q));
    });
  }

  document.getElementById('btn-grid').onclick = openGridModal;
  document.getElementById('btn-grid-close').onclick = closeGridModal;
  if (gridSearchInput) {
    gridSearchInput.oninput = (e) => filterGridItems(e.target.value);
  }
  gridModal.onclick = (e) => {
    const item = e.target.closest('.grid-item');
    if (item) {
      gotoId(item.getAttribute('data-target'));
      closeGridModal();
      return;
    }
    if (e.target === gridModal) closeGridModal();
  };

  // ── Fullscreen, Keyboard & Touch Swipe ────────────────────────────────────
  const fullBtn = document.getElementById('btn-full');
  if (fullBtn) {
    fullBtn.onclick = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen && document.exitFullscreen();
      }
    };
  }

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape' && gridModal.classList.contains('open')) closeGridModal();
      return;
    }
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      else if (gridModal.classList.contains('open')) closeGridModal();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      gotoSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft') {
      gotoSlide(currentSlide - 1);
    } else if (e.key === 'o' || e.key === 'O') {
      if (gridModal.classList.contains('open')) closeGridModal();
      else openGridModal();
    } else if (e.key === 'f' || e.key === 'F') {
      if (fullBtn) fullBtn.click();
    }
  });

  let touchStartX = null;
  let touchStartY = null;
  slidesContainer.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );
  slidesContainer.addEventListener(
    'touchend',
    (e) => {
      if (touchStartX === null || lightbox.classList.contains('open') || gridModal.classList.contains('open')) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        gotoSlide(currentSlide + (dx < 0 ? 1 : -1));
      }
    },
    { passive: true }
  );

  // ── Hash Routing & Initial Restore ────────────────────────────────────────
  function resolveInitialSlide() {
    const hashId = (window.location.hash || '').replace(/^#/, '');
    if (hashId && slides.some((s) => s.id === hashId)) {
      gotoId(hashId, { updateHash: false });
      return;
    }
    if (saved.lastSlide && slides.some((s) => s.id === saved.lastSlide)) {
      gotoId(saved.lastSlide, { updateHash: false });
      return;
    }
    updateProgressUI();
    updateMasteryDisplay();
  }

  window.addEventListener('hashchange', () => {
    const hashId = (window.location.hash || '').replace(/^#/, '');
    if (hashId && slides.some((s) => s.id === hashId)) {
      gotoId(hashId, { updateHash: false });
    }
  });

  resolveInitialSlide();
})();
