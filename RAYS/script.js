document.addEventListener('DOMContentLoaded', () => {
  // =======================================================
  //                ELEMENTOS DO DOM
  // =======================================================
  const titleContainer = document.getElementById("title-container");
  const difficultySelect = document.getElementById("difficulty");
  const startBtn = document.getElementById("startBtn");
  const gameBoard = document.getElementById("gameBoard");
  const resetBtn = document.getElementById("resetBtn");
  const timerEl = document.getElementById("timer");
  const acertosEl = document.getElementById("acertos");
  const errosEl = document.getElementById("erros");
  const statusBox = document.getElementById("status");
  const startScreen = document.getElementById("start-screen");
  const modalOverlay = document.getElementById("modal-overlay");
  const modalTitle = document.getElementById("modal-title");
  const modalInstructions = document.getElementById("modal-instructions");
  const christmasTree = document.getElementById("christmasTree");
  const rulesBtn = document.getElementById("rulesBtn");
  const rulesModalOverlay = document.getElementById("rules-modal-overlay");
  const closeRulesBtn = document.getElementById("closeRulesBtn");
  const musicBtn = document.getElementById("musicBtn");
  const musicOnIcon = document.getElementById("musicOnIcon");
  const musicOffIcon = document.getElementById("musicOffIcon");
  const backgroundMusic = document.getElementById("backgroundMusic");


  
  function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  const produtos = [ "belle", "blue", "bolsas", "chaverde", "cremeHidratante", "esfoliante", "flora", "florababy", "floracare", "florape", "lotus", "macadamia", "mousse", "numerodois", "oleo", "parfum", "pink", "reserva", "rosa", "saboneteGel", "selvagem", "serumfacial", "produto23", "produto24", "produto25", "produto26", "produto27", "produto28" ];

  function getGameConfig(difficulty) {
    switch (difficulty) {
      case "easy":   return { pairs: 6,  time: 90, maxErros: 10, discount: "10% OFF" }; 
      case "medium": return { pairs: 15, time: 120, maxErros: 40, discount: "15% OFF" };
      case "hard":   return { pairs: 27, time: 200, maxErros: 60, discount: "50% OFF" };
      default:       return { pairs: 6,  time: 90, maxErros: 10, discount: "10% OFF" }; 
    }
  }

  let flippedCards = [], matchedCards = [], timer, acertos = 0, erros = 0, gameOver = false, currentConfig = {}, isMusicPlaying = false;



  function showElement(element, duration = 300) { element.classList.remove('hidden'); setTimeout(() => { element.classList.remove('opacity-0', 'pointer-events-none'); }, 10); }
  function hideElement(element, duration = 300) { element.classList.add('opacity-0', 'pointer-events-none'); setTimeout(() => { element.classList.add('hidden'); }, duration); }

  function showEndModal(isWinner) {
      if (isWinner) {
          modalTitle.innerHTML = `Parabéns! Você ganhou <span class="text-green-600">${currentConfig.discount}!</span>`;
          modalInstructions.style.display = 'block'; 
      } else {
          modalTitle.innerHTML = "Não foi dessa vez...";
          modalInstructions.style.display = 'none'; 
      }
      showElement(modalOverlay);
  }
  


  function createCard(productName, index) { const imgPath = `assets/produtos/${productName}.png`; const card = document.createElement("div"); card.className = "bg-white border-4 border-brand-green rounded-2xl shadow-md flex items-center justify-center aspect-square cursor-pointer select-none overflow-hidden relative transition-transform duration-300 hover:scale-105"; card.dataset.index = index; card.dataset.img = productName; const img = document.createElement("img"); img.src = imgPath; img.alt = productName; img.className = "w-full h-full object-contain rounded-xl hidden"; const back = document.createElement("div"); back.className = "absolute inset-0 bg-white flex items-center justify-center"; const backImg = document.createElement("img"); backImg.src = "assets/produtos/rays logo natal.png"; backImg.alt = "Verso da carta"; backImg.className = "w-full h-full object-contain zoom-logo-verso"; back.appendChild(backImg); card.appendChild(img); card.appendChild(back); card.addEventListener("click", () => { if (!gameOver && flippedCards.length < 2 && !flippedCards.includes(card) && !matchedCards.includes(card)) { flipCard(card); flippedCards.push(card); if (flippedCards.length === 2) { checkMatch(); } } }); return card; }
  function flipCard(card) { card.querySelector("img").classList.remove("hidden"); card.querySelector("div").classList.add("hidden"); }
  function unflipCards() { const [c1, c2] = flippedCards; c1.classList.add('animate-shake', 'border-red-500'); c2.classList.add('animate-shake', 'border-red-500'); setTimeout(() => { c1.querySelector("img").classList.add("hidden"); c1.querySelector("div").classList.remove("hidden"); c2.querySelector("img").classList.add("hidden"); c2.querySelector("div").classList.remove("hidden"); c1.classList.remove('animate-shake', 'border-red-500'); c2.classList.remove('animate-shake', 'border-red-500'); flippedCards = []; }, 1000); }
  function markAsMatched(card1, card2) { card1.classList.remove("border-brand-green"); card1.classList.add("border-green-500"); card2.classList.remove("border-brand-green"); card2.classList.add("border-green-500"); matchedCards.push(card1, card2); }
  function checkMatch() { const [c1, c2] = flippedCards; if (c1.dataset.img === c2.dataset.img) { acertos++; acertosEl.textContent = acertos; markAsMatched(c1, c2); flippedCards = []; if (acertos === currentConfig.pairs) { clearInterval(timer); gameOver = true; setTimeout(() => showEndModal(true), 500); } } else { erros++; errosEl.textContent = erros; unflipCards(); if (erros >= currentConfig.maxErros) { clearInterval(timer); gameOver = true; setTimeout(() => showEndModal(false), 500); } } }
  function startTimer() { let tl = currentConfig.time; timerEl.textContent = tl; timer = setInterval(() => { tl--; timerEl.textContent = tl; if (tl <= 0) { clearInterval(timer); gameOver = true; showEndModal(false); } }, 1000); }



  function initGame() {
    const difficulty = difficultySelect.value;
    if (!difficulty) { alert("Por favor, selecione um nível!"); return; }
    
    currentConfig = getGameConfig(difficulty);
    gameOver = false; acertos = 0; erros = 0; flippedCards = []; matchedCards = []; clearInterval(timer);
    
    acertosEl.textContent = "0";
    errosEl.textContent = "0";
    hideElement(titleContainer);
    hideElement(modalOverlay);
    hideElement(startScreen);
    hideElement(christmasTree);
  
    showElement(statusBox);
    showElement(gameBoard, 500);
    
    // --- CORREÇÕES APLICADAS AQUI ---
    gameBoard.innerHTML = ""; // Corrigido o erro de sintaxe
    gameBoard.setAttribute('data-difficulty', difficulty); // Usando a lógica correta para responsividade
    // A linha "className = ..." e a linha "gameBoard" solta foram removidas.

    const selected = shuffle([...produtos]).slice(0, currentConfig.pairs);
    const gameSet = shuffle([...selected, ...selected]);

    gameSet.forEach((product, i) => {
      gameBoard.appendChild(createCard(product, i));
    });
    
    startTimer();
  }

  function resetGame() {
    hideElement(modalOverlay);
    hideElement(statusBox);
    hideElement(gameBoard, 500);
    showElement(titleContainer);
    showElement(startScreen);
    showElement(christmasTree);
    gameBoard.innerHTML = "";
    clearInterval(timer);
    difficultySelect.value = "";
  }



  rulesBtn.addEventListener('click', () => showElement(rulesModalOverlay));
  closeRulesBtn.addEventListener('click', () => hideElement(rulesModalOverlay));
  
  // event listener para música
  musicBtn.addEventListener('click', () => {
    if (!backgroundMusic) {
      console.error("Elemento de áudio não encontrado! Verifique o ID 'backgroundMusic'.");
      return;
    }
    isMusicPlaying = !isMusicPlaying;
    if (isMusicPlaying) { 
      backgroundMusic.play().catch(e => console.error("Não foi possível tocar a música:", e)); 
      musicOnIcon.classList.remove('hidden'); 
      musicOffIcon.classList.add('hidden'); 
    } else { 
      backgroundMusic.pause(); 
      musicOnIcon.classList.add('hidden'); 
      musicOffIcon.classList.remove('hidden'); 
    }
  });

  startBtn.addEventListener("click", initGame);
  resetBtn.addEventListener("click", resetGame);

});