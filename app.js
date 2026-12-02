let totalStars = parseInt(localStorage.getItem('english_kids_stars') || '0', 10);
let currentCategoryKey = null;
let currentGrammarSub = 'alphabet';
let currentMathSub = 'tables';
let currentMathOperation = 'addition';
let activeItems = [];
let selectedWordCard = null;

// Alphabet data with phonetic pronunciation hints
const alphabetData = [
  { upper: 'A', lower: 'a', sound: 'A', phonetics: '/eɪ/' },
  { upper: 'B', lower: 'b', sound: 'B', phonetics: '/biː/' },
  { upper: 'C', lower: 'c', sound: 'C', phonetics: '/siː/' },
  { upper: 'D', lower: 'd', sound: 'D', phonetics: '/diː/' },
  { upper: 'E', lower: 'e', sound: 'E', phonetics: '/iː/' },
  { upper: 'F', lower: 'f', sound: 'F', phonetics: '/ɛf/' },
  { upper: 'G', lower: 'g', sound: 'G', phonetics: '/dʒiː/' },
  { upper: 'H', lower: 'h', sound: 'H', phonetics: '/eɪtʃ/' },
  { upper: 'I', lower: 'i', sound: 'I', phonetics: '/aɪ/' },
  { upper: 'J', lower: 'j', sound: 'J', phonetics: '/dʒeɪ/' },
  { upper: 'K', lower: 'k', sound: 'K', phonetics: '/keɪ/' },
  { upper: 'L', lower: 'l', sound: 'L', phonetics: '/ɛl/' },
  { upper: 'M', lower: 'm', sound: 'M', phonetics: '/ɛm/' },
  { upper: 'N', lower: 'n', sound: 'N', phonetics: '/ɛn/' },
  { upper: 'O', lower: 'o', sound: 'O', phonetics: '/oʊ/' },
  { upper: 'P', lower: 'p', sound: 'P', phonetics: '/piː/' },
  { upper: 'Q', lower: 'q', sound: 'Q', phonetics: '/kjuː/' },
  { upper: 'R', lower: 'r', sound: 'R', phonetics: '/ɑːr/' },
  { upper: 'S', lower: 's', sound: 'S', phonetics: '/ɛs/' },
  { upper: 'T', lower: 't', sound: 'T', phonetics: '/tiː/' },
  { upper: 'U', lower: 'u', sound: 'U', phonetics: '/juː/' },
  { upper: 'V', lower: 'v', sound: 'V', phonetics: '/viː/' },
  { upper: 'W', lower: 'w', sound: 'W', phonetics: '/ˈdʌbəl.juː/' },
  { upper: 'X', lower: 'x', sound: 'X', phonetics: '/ɛks/' },
  { upper: 'Y', lower: 'y', sound: 'Y', phonetics: '/waɪ/' },
  { upper: 'Z', lower: 'z', sound: 'Z', phonetics: '/zɛd/' }
];

document.addEventListener("DOMContentLoaded", () => {
  updateStarBadge(false);
});

function navigate(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + screenId);
  if (target) target.classList.add('active');
}

function updateStarBadge(animate = true) {
  const badge = document.getElementById('star-badge');
  const countEl = document.getElementById('star-count');
  countEl.textContent = totalStars;
  localStorage.setItem('english_kids_stars', totalStars);
  if (animate) {
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
  }
}

function speakWord(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }
}

function speakLetter(letter) {
  speakWord(letter);
}

function speakFullAlphabet() {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  alphabetData.forEach((item, index) => {
    setTimeout(() => {
      const u = new SpeechSynthesisUtterance(item.upper);
      u.lang = 'en-US';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }, index * 600);
  });
}

function startCategoryGame(categoryKey) {
  currentCategoryKey = categoryKey;
  const categoryNames = window.categoryNames || {};
  document.getElementById('current-game-title').textContent = categoryNames[categoryKey] || "Ghép Từ / Word Matching";
  navigate('drag-game');

  const grammarNav = document.getElementById('grammar-nav-bar');
  const mathNav = document.getElementById('math-nav-bar');
  const mathTablesNav = document.getElementById('math-tables-nav-bar');
  const alphabetContainer = document.getElementById('grammar-alphabet-container');
  const dragBoard = document.getElementById('main-drag-board');
  const gameActions = document.getElementById('standard-game-actions');

  if (categoryKey === 'grammar') {
    grammarNav.style.display = 'flex';
    mathNav.style.display = 'none';
    mathTablesNav.style.display = 'none';
    selectGrammarSubcategory('alphabet');
  } else if (categoryKey === 'mathematics') {
    grammarNav.style.display = 'none';
    mathNav.style.display = 'flex';
    alphabetContainer.style.display = 'none';
    dragBoard.style.display = 'grid';
    gameActions.style.display = 'flex';
    selectMathSubcategory('tables');
  } else {
    grammarNav.style.display = 'none';
    mathNav.style.display = 'none';
    mathTablesNav.style.display = 'none';
    alphabetContainer.style.display = 'none';
    dragBoard.style.display = 'grid';
    gameActions.style.display = 'flex';
    restartCurrentCategory();
  }
}

/* ==================== GRAMMAR SUB-ROUTING ==================== */
function selectGrammarSubcategory(subKey) {
  currentGrammarSub = subKey;
  document.querySelectorAll('#grammar-nav-bar .btn-subcat').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById('btn-sub-' + subKey);
  if (activeBtn) activeBtn.classList.add('active');

  const alphabetContainer = document.getElementById('grammar-alphabet-container');
  const dragBoard = document.getElementById('main-drag-board');
  const gameActions = document.getElementById('standard-game-actions');
  const banner = document.getElementById('score-banner');
  banner.className = 'score-banner';
  banner.textContent = '';

  if (subKey === 'alphabet') {
    alphabetContainer.style.display = 'flex';
    dragBoard.style.display = 'none';
    gameActions.style.display = 'none';

    document.getElementById('game-instruction-vi').textContent =
      "Nhấp vào biểu tượng loa để nghe cách phát âm từng chữ cái Tiếng Anh!";
    document.getElementById('game-instruction-en').textContent =
      "Click the speaker icon to hear the pronunciation of each English letter!";

    renderAlphabetList();
  } else {
    alphabetContainer.style.display = 'none';
    dragBoard.style.display = 'grid';
    gameActions.style.display = 'flex';

    document.getElementById('game-instruction-vi').textContent =
      "Nhấp vào từ Tiếng Anh bên phải, sau đó nhấp vào ô Tiếng Việt bên trái để đặt từ!";
    document.getElementById('game-instruction-en').textContent =
      "Click an English word on the right, then click the matching Vietnamese box on the left!";

    restartCurrentCategory();
  }
}

/* ==================== MATHEMATICS SUB-ROUTING ==================== */
function selectMathSubcategory(subKey) {
  currentMathSub = subKey;
  
  document.querySelectorAll('#math-nav-bar .btn-subcat').forEach(b => b.classList.remove('active'));
  
  let activeBtnId = 'btn-math-tables';
  if (subKey === 'fractions_remainders') {
    activeBtnId = 'btn-math-fractions-remainders';
  } else if (subKey === 'order_of_operations') {
    activeBtnId = 'btn-math-order-of-operations';
  }

  const activeBtn = document.getElementById(activeBtnId);
  if (activeBtn) activeBtn.classList.add('active');

  const mathTablesNav = document.getElementById('math-tables-nav-bar');

  if (subKey === 'tables') {
    if (mathTablesNav) mathTablesNav.style.display = 'flex';
    selectMathOperation('addition');
  } else {
    if (mathTablesNav) mathTablesNav.style.display = 'none';
    restartCurrentCategory();
  }
}

function selectMathOperation(opKey) {
  currentMathOperation = opKey;
  document.querySelectorAll('#math-tables-nav-bar .btn-nested').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById('btn-math-op-' + opKey);
  if (activeBtn) activeBtn.classList.add('active');

  restartCurrentCategory();
}

function renderAlphabetList() {
  const container = document.getElementById('alphabet-grid');
  container.innerHTML = '';

  alphabetData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'alphabet-card';
    card.title = `Phát âm chữ ${item.upper}`;

    card.innerHTML = `
      <button class="btn-speaker" onclick="event.stopPropagation(); speakLetter('${item.upper}')" title="Nghe chữ ${item.upper}">🔊</button>
      <div class="letter-info">
        <span class="letter-upper">${item.upper}</span>
        <span class="letter-lower">${item.lower}</span>
        <span class="letter-phonetic">${item.phonetics}</span>
      </div>
    `;

    card.addEventListener('click', () => {
      speakLetter(item.upper);
    });

    container.appendChild(card);
  });
}

function restartCurrentCategory() {
  const banner = document.getElementById('score-banner');
  banner.className = 'score-banner';
  banner.textContent = '';

  const submitBtn = document.getElementById('btn-submit');
  submitBtn.style.display = 'inline-flex';
  submitBtn.disabled = true;

  clearSelection();

  let pool = [];
  const rowCount = 7;

  if (currentCategoryKey === 'grammar' && window.grammarSubsets && window.grammarSubsets[currentGrammarSub]) {
    pool = window.grammarSubsets[currentGrammarSub];
  } else if (currentCategoryKey === 'mathematics') {
    if (currentMathSub === 'tables') {
      if (window.mathSubsets && window.mathSubsets[currentMathOperation]) {
        pool = window.mathSubsets[currentMathOperation];
      }
    } else if (currentMathSub === 'fractions_remainders') {
      if (window.mathSubsets && window.mathSubsets.fractions_remainders) {
        pool = window.mathSubsets.fractions_remainders;
      }
    } else if (currentMathSub === 'order_of_operations') {
      if (window.mathSubsets && window.mathSubsets.order_of_operations) {
        pool = window.mathSubsets.order_of_operations;
      }
    }
    
    // Safety fallback
    if (!pool || pool.length === 0) {
      pool = (window.datasets && window.datasets.mathematics) || [];
    }
  } else {
    pool = (window.datasets && window.datasets[currentCategoryKey]) || (window.datasets && window.datasets.fruits) || [];
  }

  const refreshBtnText = document.querySelector('#standard-game-actions .btn-refresh .btn-text');
  if (refreshBtnText) {
    refreshBtnText.textContent = `Đổi ${rowCount} Mục Mới / Next ${rowCount}`;
  }

  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  activeItems = shuffled.slice(0, Math.min(rowCount, shuffled.length));

  if (currentCategoryKey === 'spelling') {
    renderSpellingTypingBoard();
  } else {
    renderStandardBoard();
  }
}

/* ==================== SPELLING (TYPING) MODE ==================== */
function renderSpellingTypingBoard() {
  const slotsContainer = document.getElementById('target-slots-container');
  const sourceBank = document.getElementById('source-cards-bank');

  document.getElementById('left-col-title').textContent = "Tiếng Việt / Vietnamese";
  document.getElementById('game-instruction-vi').textContent =
    "Nhập từ Tiếng Anh tương ứng vào ô bên phải cho từng từ Tiếng Việt!";
  document.getElementById('game-instruction-en').textContent =
    "Type the matching English word in the box on the right for each Vietnamese word!";
  document.getElementById('right-col-title').textContent = "English Word";
  document.getElementById('right-col-sub').textContent = "Nhập câu trả lời / Type here";

  slotsContainer.innerHTML = '';
  sourceBank.innerHTML = '';

  activeItems.forEach((item, index) => {
    const slotRow = document.createElement('div');
    slotRow.className = 'slot-row spelling-prompt-row';
    slotRow.dataset.rowIndex = index;

    const speechText = (item.speech || item.en).replace(/'/g, "\\'");
    slotRow.innerHTML = `
      <button class="btn-speaker" onclick="event.stopPropagation(); speakWord('${speechText}')" title="Nghe từ">🔊</button>
      <div class="target-label">
        <span class="target-name-vi">${item.vi}</span>
      </div>
      <div class="status-badge" id="spelling-status-${index}"></div>
    `;

    slotsContainer.appendChild(slotRow);
  });

  activeItems.forEach((item, index) => {
    const inputWrapper = document.createElement('div');
    inputWrapper.className = 'spelling-input-row';
    inputWrapper.dataset.slotIndex = index;
    inputWrapper.dataset.targetEn = item.en.toLowerCase();

    inputWrapper.innerHTML = `
      <input type="text" 
             class="spelling-text-input" 
             id="spelling-input-${index}" 
             placeholder="Gõ từ tại đây..." 
             autocomplete="off" 
             autocorrect="off" 
             spellcheck="false" 
             oninput="checkSubmitButtonState()" />
      <button class="btn-clear-slot" onclick="clearTypedInput(${index})" title="Xóa ô này">↺</button>
    `;

    sourceBank.appendChild(inputWrapper);
  });

  setTimeout(() => {
    const firstInput = document.getElementById('spelling-input-0');
    if (firstInput) firstInput.focus();
  }, 100);

  checkSubmitButtonState();
}

function clearTypedInput(index) {
  const inputEl = document.getElementById(`spelling-input-${index}`);
  const wrapper = document.querySelector(`.spelling-input-row[data-slot-index="${index}"]`);
  if (!inputEl || (wrapper && wrapper.dataset.locked)) return;
  inputEl.value = '';
  inputEl.focus();
  checkSubmitButtonState();
}

/* ==================== STANDARD MATCHING MODE ==================== */
function renderStandardBoard() {
  const slotsContainer = document.getElementById('target-slots-container');
  const sourceBank = document.getElementById('source-cards-bank');

  if (currentCategoryKey === 'mathematics') {
    if (currentMathSub === 'tables') {
      document.getElementById('left-col-title').textContent = "Phép Tính / Equation";
      document.getElementById('right-col-title').textContent = "Kết Quả / Number";
      document.getElementById('game-instruction-vi').textContent =
        "Nhấp vào con số bên phải, sau đó nhấp vào phép tính bên trái tương ứng!";
      document.getElementById('game-instruction-en').textContent =
        "Click a number card on the right, then click the matching equation box on the left!";
    } else if (currentMathSub === 'fractions_remainders') {
      document.getElementById('left-col-title').textContent = "Phép Chia / Equation";
      document.getElementById('right-col-title').textContent = "Thương & Số Dư / Remainder";
      document.getElementById('game-instruction-vi').textContent =
        "Nhấp vào đáp án số dư bên phải, sau đó nhấp vào phép chia tương ứng!";
      document.getElementById('game-instruction-en').textContent =
        "Click a remainder card on the right, then click the matching equation on the left!";
    } else if (currentMathSub === 'order_of_operations') {
      document.getElementById('left-col-title').textContent = "Biểu Thức / Expression";
      document.getElementById('right-col-title').textContent = "Giá Trị / Value";
      document.getElementById('game-instruction-vi').textContent =
        "Các dấu ngoặc, tiếp đến là các số mũ, sau đó là phép nhân và phép chia theo thứ tự từ trái sang phải, và cuối cùng là phép cộng và phép trừ theo thứ tự từ trái sang phải.";
      document.getElementById('game-instruction-en').textContent =
        "Rules: Parentheses, followed by Exponents, then Multiplication and Division from left to right, and finally Addition and Subtraction from left to right.";
    }
  } else {
    document.getElementById('left-col-title').textContent = "Tiếng Việt / Vietnamese";
    document.getElementById('right-col-title').textContent = "Tiếng Anh / English";
    document.getElementById('game-instruction-vi').textContent =
      "Nhấp vào từ Tiếng Anh bên phải, sau đó nhấp vào ô Tiếng Việt bên trái để đặt từ!";
    document.getElementById('game-instruction-en').textContent =
      "Click an English word on the right, then click the matching Vietnamese box on the left!";
  }

  document.getElementById('right-col-sub').textContent = "Nhấp chọn thẻ / Click to select";

  slotsContainer.innerHTML = '';
  sourceBank.innerHTML = '';
  clearSelection();

  activeItems.forEach((item) => {
    const slotRow = document.createElement('div');
    slotRow.className = 'slot-row';
    slotRow.dataset.targetEn = item.en;

    const speechText = (item.speech || item.en).replace(/'/g, "\\'");
    slotRow.innerHTML = `
      <button class="btn-speaker" onclick="event.stopPropagation(); speakWord('${speechText}')" title="Nghe">🔊</button>
      <div class="target-label">
        <span class="target-name-vi">${item.icon ? item.icon + ' ' : ''}${item.vi}</span>
      </div>
      <div class="drop-zone"></div>
      <div class="status-badge"></div>
    `;

    slotRow.addEventListener('click', () => {
      if (slotRow.dataset.locked) return;
      handleStandardSlotClick(slotRow);
    });

    slotsContainer.appendChild(slotRow);
  });

  const shuffledCards = [...activeItems].sort(() => 0.5 - Math.random());
  shuffledCards.forEach(item => {
    const card = createWordCard(item);
    sourceBank.appendChild(card);
  });

  sourceBank.onclick = (e) => {
    if (e.target === sourceBank && selectedWordCard) {
      sourceBank.appendChild(selectedWordCard);
      clearSelection();
      checkSubmitButtonState();
    }
  };

  checkSubmitButtonState();
}

function createWordCard(item) {
  const card = document.createElement('div');
  card.className = 'drag-card';
  card.dataset.en = item.en;

  const speechText = (item.speech || item.en).replace(/'/g, "\\'");
  card.innerHTML = `
    <div class="drag-card-left">
      <span class="fruit-en-word">${item.en}</span>
    </div>
    <button class="btn-speaker" onclick="event.stopPropagation(); speakWord('${speechText}')" title="Nghe">🔊</button>
  `;

  card.addEventListener('click', (e) => {
    if (card.classList.contains('locked')) return;
    e.stopPropagation();
    handleCardClick(card);
  });

  return card;
}

function handleCardClick(card) {
  const parentDropZone = card.closest('.drop-zone');

  if (parentDropZone) {
    document.getElementById('source-cards-bank').appendChild(card);
    parentDropZone.classList.remove('filled');
    clearSelection();
    checkSubmitButtonState();
    return;
  }

  if (selectedWordCard === card) {
    clearSelection();
    return;
  }

  selectCard(card);
}

function handleStandardSlotClick(slotRow) {
  const dropZone = slotRow.querySelector('.drop-zone');
  const existingCard = dropZone.querySelector('.drag-card');

  if (selectedWordCard) {
    const sourceBankEl = document.getElementById('source-cards-bank');

    if (existingCard && existingCard !== selectedWordCard) {
      sourceBankEl.appendChild(existingCard);
    }

    dropZone.innerHTML = '';
    dropZone.appendChild(selectedWordCard);
    dropZone.classList.add('filled');

    clearSelection();
    checkSubmitButtonState();
  } else if (existingCard) {
    selectCard(existingCard);
  }
}

function selectCard(card) {
  clearSelection();
  selectedWordCard = card;
  card.classList.add('selected-active');
  document.querySelectorAll('.slot-row:not([data-locked])').forEach(row => {
    row.classList.add('ready-target');
  });
}

function clearSelection() {
  if (selectedWordCard) {
    selectedWordCard.classList.remove('selected-active');
    selectedWordCard = null;
  }
  document.querySelectorAll('.slot-row').forEach(row => {
    row.classList.remove('ready-target');
  });
}

/* ==================== SUBMIT VALIDATION & EVALUATION ==================== */
function checkSubmitButtonState() {
  const submitBtn = document.getElementById('btn-submit');

  if (currentCategoryKey === 'spelling') {
    const inputs = document.querySelectorAll('.spelling-text-input');
    let filledCount = 0;
    inputs.forEach(inp => {
      if (inp.value.trim().length > 0) filledCount++;
    });
    submitBtn.disabled = (filledCount < activeItems.length);
  } else {
    const dropZones = document.querySelectorAll('.drop-zone');
    let filledCount = 0;
    dropZones.forEach(dz => {
      if (dz.querySelector('.drag-card')) filledCount++;
    });
    submitBtn.disabled = (filledCount < activeItems.length);
  }
}

function submitAnswers() {
  clearSelection();

  if (currentCategoryKey === 'spelling') {
    const inputRows = document.querySelectorAll('.spelling-input-row');
    let correctCount = 0;
    const totalSlots = inputRows.length;

    inputRows.forEach((row, index) => {
      const targetEn = row.dataset.targetEn.trim().toLowerCase();
      const inputEl = document.getElementById(`spelling-input-${index}`);
      const leftRow = document.querySelector(`.spelling-prompt-row[data-row-index="${index}"]`);
      const statusBadge = document.getElementById(`spelling-status-${index}`);

      const userText = inputEl.value.trim().toLowerCase();

      if (userText === targetEn) {
        row.classList.add('correct');
        row.classList.remove('wrong');
        if (leftRow) {
          leftRow.classList.add('correct');
          leftRow.classList.remove('wrong');
        }
        if (statusBadge) statusBadge.textContent = '✅';
        correctCount++;
      } else {
        row.classList.add('wrong');
        row.classList.remove('correct');
        if (leftRow) {
          leftRow.classList.add('wrong');
          leftRow.classList.remove('correct');
        }
        if (statusBadge) statusBadge.textContent = '❌';
      }

      inputEl.disabled = true;
      row.dataset.locked = 'true';
      if (leftRow) leftRow.dataset.locked = 'true';
    });

    handleGameCompletion(correctCount, totalSlots);
  } else {
    const slotRows = document.querySelectorAll('.slot-row');
    let correctCount = 0;
    const totalSlots = slotRows.length;

    slotRows.forEach(row => {
      const targetEn = row.dataset.targetEn;
      const dropZone = row.querySelector('.drop-zone');
      const card = dropZone.querySelector('.drag-card');
      const statusBadge = row.querySelector('.status-badge');

      if (card) {
        const cardEn = card.dataset.en;
        if (cardEn.toLowerCase() === targetEn.toLowerCase()) {
          row.classList.add('correct');
          row.classList.remove('wrong');
          statusBadge.textContent = '✅';
          correctCount++;
        } else {
          row.classList.add('wrong');
          row.classList.remove('correct');
          statusBadge.textContent = '❌';
        }
        card.classList.add('locked');
        row.dataset.locked = 'true';
      }
    });

    handleGameCompletion(correctCount, totalSlots);
  }
}

function handleGameCompletion(correctCount, totalSlots) {
  const banner = document.getElementById('score-banner');
  banner.className = 'score-banner show';
  const submitBtn = document.getElementById('btn-submit');
  submitBtn.disabled = true;

  if (correctCount === totalSlots) {
    const starsAwarded = totalSlots * 5;
    totalStars += starsAwarded;
    updateStarBadge(true);
    triggerStarParticles();

    banner.className = 'score-banner show all-correct';
    banner.textContent = `🎉 Tuyệt vời! Bạn đã đúng hết ${correctCount}/${totalSlots} câu và nhận được +${starsAwarded} ⭐!`;
    speakWord("Fantastic! All answers are correct!");
  } else {
    banner.className = 'score-banner show failed';
    banner.textContent = `💡 Bạn đã hoàn thành! Bạn đúng ${correctCount}/${totalSlots} câu. Hãy bấm đổi ${totalSlots} mục mới để luyện tiếp nhé!`;
    speakWord("Good effort! Try a new set!");
  }
}

function triggerStarParticles() {
  for (let i = 0; i < 7; i++) {
    setTimeout(() => {
      const star = document.createElement('div');
      star.className = 'flying-star';
      star.textContent = '⭐';

      const startX = window.innerWidth / 2 + (Math.random() * 200 - 100);
      const startY = window.innerHeight / 2 + (Math.random() * 100 - 50);
      star.style.left = startX + 'px';
      star.style.top = startY + 'px';
      document.body.appendChild(star);

      const badgeRect = document.getElementById('star-badge').getBoundingClientRect();
      const targetX = badgeRect.left + badgeRect.width / 2;
      const targetY = badgeRect.top + badgeRect.height / 2;

      requestAnimationFrame(() => {
        star.style.left = targetX + 'px';
        star.style.top = targetY + 'px';
        star.style.transform = 'translate(-50%, -50%) scale(0.5)';
        star.style.opacity = '0.3';
      });

      setTimeout(() => {
        star.remove();
      }, 750);
    }, i * 100);
  }
}