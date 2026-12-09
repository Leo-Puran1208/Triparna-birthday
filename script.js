// Birthday website for Triparna
// Save as script.js in the same folder as index.html.
// Background music
// ------------------------------------------------------------
// BACKGROUND MUSIC - PAUSE DURING VOICE NOTES AND OUR SONG
// ------------------------------------------------------------

const backgroundMusic = document.getElementById("backgroundMusic");

const otherAudioPlayers = document.querySelectorAll(
  "#song audio, #voice audio"
);

let backgroundWasPlaying = false;

function resumeBackgroundMusic() {
  const anotherAudioIsPlaying = [...otherAudioPlayers].some(
    audio => !audio.paused && !audio.ended
  );

  if (
    backgroundMusic &&
    backgroundWasPlaying &&
    !anotherAudioIsPlaying
  ) {
    backgroundMusic.play().catch(() => {});
    backgroundWasPlaying = false;
  }
}

if (backgroundMusic) {
  backgroundMusic.volume = 0.30;

  // Start background music after the visitor's first interaction
  document.addEventListener("click", function startBackgroundMusic() {
    backgroundMusic.play().catch(() => {});
  }, { once: true });

  otherAudioPlayers.forEach(audio => {
    audio.addEventListener("play", () => {
      if (!backgroundMusic.paused) {
        backgroundWasPlaying = true;
        backgroundMusic.pause();
      }
    });

    audio.addEventListener("pause", resumeBackgroundMusic);
    audio.addEventListener("ended", resumeBackgroundMusic);
  });
}
document.addEventListener("DOMContentLoaded", () => {

  // ============================================================
  // SOUND EFFECTS SYSTEM
  // Place all 11 WAV files inside assets/sounds/
  // ============================================================

  const soundEffects = {};

  const soundFiles = {
    pageTurn: "assets/sounds/page-turn.wav",
    swipe: "assets/sounds/swipe.wav",
    touch: "assets/sounds/touch.wav",
    balloonPop: "assets/sounds/balloon-pop.wav",
    matchCorrect: "assets/sounds/match-correct.wav",
    matchWrong: "assets/sounds/match-wrong.wav",
    spin: "assets/sounds/spin.wav",
    scratch: "assets/sounds/scratch.wav",
    reveal: "assets/sounds/reveal.wav",
    click: "assets/sounds/click.wav",
    envelopeOpen: "assets/sounds/envelope-open.wav"
  };

  Object.entries(soundFiles).forEach(([name, path]) => {
    const audio = new Audio(path);
    audio.preload = "auto";
    audio.volume = 0.55;
    soundEffects[name] = audio;
  });

  function playSound(name) {
    const audio = soundEffects[name];
    if (!audio) return;

    audio.loop = false;
    audio.pause();
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  function startLoopSound(name) {
    const audio = soundEffects[name];
    if (!audio || !audio.paused) return;

    audio.loop = true;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  function stopLoopSound(name) {
    const audio = soundEffects[name];
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.loop = false;
  }

  // ============================================================
  // 1. BIRTHDAY COUNTDOWN + FULL-SCREEN PARTY CELEBRATION
  // ============================================================

  const birthdayTime = new Date("2026-12-10T00:00:00+05:30").getTime();
  let partyStarted = false;

  function launchBirthdayParty() {
    if (partyStarted) return;
    partyStarted = true;

    const partyOverlay = document.createElement("div");
    partyOverlay.id = "birthdayPartyOverlay";

    partyOverlay.innerHTML = `
      <div class="party-message">
        <div class="party-poppers">🎉 🎊 🎉</div>
        <h1>HAPPY BIRTHDAY!</h1>
        <h2>TRIPARNA ❤️</h2>
        <p>Today is all about you, my girl!</p>
        <div class="party-hearts">💗 💖 💗</div>
        <button id="closeBirthdayParty">Let's Celebrate! ❤️</button>
      </div>
    `;

    document.body.appendChild(partyOverlay);

    const partyStyle = document.createElement("style");
    partyStyle.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap');

      #birthdayPartyOverlay {
        position: fixed;
        inset: 0;
        z-index: 999999;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: rgba(10, 5, 20, 0.94);
        animation: partyFadeIn 1s ease forwards;
      }

      #birthdayPartyOverlay .party-message {
        font-family: 'Cormorant Garamond', serif !important;
      }

      #birthdayPartyOverlay .party-message h1 {
        font-family: 'Playfair Display', serif !important;
        font-size: clamp(38px, 7vw, 68px);
        font-weight: 700;
        letter-spacing: 3px;
        line-height: 1.2;
        color: #ff8ab8;
        text-shadow: 0 0 25px #ff4d94;
      }

      #birthdayPartyOverlay .party-message h2 {
        font-family: 'Cinzel', serif !important;
        font-weight: 600;
        letter-spacing: 5px;
      }

      #birthdayPartyOverlay .party-message p {
        font-family: 'Cormorant Garamond', serif !important;
        font-size: 25px;
      }

      #birthdayPartyOverlay #closeBirthdayParty {
        font-family: 'Poppins', sans-serif !important;
        font-weight: 600;
        letter-spacing: 1px;
      }

      .party-message {
        position: relative;
        z-index: 3;
        text-align: center;
        color: #fff;
        padding: 25px;
        animation: partyZoom 1s ease;
      }

      .party-poppers {
        font-size: clamp(40px, 10vw, 85px);
        animation: partyBounce 1s infinite alternate;
      }

      .party-message h1 {
        color: #ff8ab8;
        margin: 15px 0;
        text-shadow: 0 0 25px #ff4d94;
      }

      .party-message h2 {
        font-size: clamp(25px, 6vw, 48px);
        color: #ffe1a8;
        margin: 10px 0;
      }

      .party-message p {
        color: #f8dce9;
      }

      .party-hearts {
        font-size: 35px;
        margin: 20px;
      }

      #closeBirthdayParty {
        border: none;
        border-radius: 30px;
        padding: 14px 28px;
        background: linear-gradient(135deg, #ff5b9b, #d93d83);
        color: white;
        font-size: 16px;
        cursor: pointer;
        box-shadow: 0 0 25px #ff5b9b;
      }

      .party-confetti {
        position: absolute;
        top: -30px;
        pointer-events: none;
        animation: partyFall linear forwards;
      }

      .party-burst {
        position: absolute;
        font-size: 35px;
        pointer-events: none;
        animation: partyBurst 2s ease-out forwards;
      }

      @keyframes partyFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes partyZoom {
        from { transform: scale(.5); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }

      @keyframes partyBounce {
        from { transform: translateY(0) rotate(-8deg); }
        to { transform: translateY(-15px) rotate(8deg); }
      }

      @keyframes partyFall {
        to {
          transform: translateY(110vh) rotate(900deg);
          opacity: 0;
        }
      }

      @keyframes partyBurst {
        0% {
          transform: translate(0, 0) scale(.3);
          opacity: 1;
        }
        100% {
          transform: translate(var(--burst-x), var(--burst-y)) scale(1.5);
          opacity: 0;
        }
      }
    `;

    document.head.appendChild(partyStyle);

    const confettiItems = ["🎊", "✨", "💖", "🎉", "🌸", "⭐", "💕"];

    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("span");
      confetti.className = "party-confetti";
      confetti.textContent =
        confettiItems[Math.floor(Math.random() * confettiItems.length)];
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.fontSize = (15 + Math.random() * 25) + "px";
      confetti.style.animationDuration = (3 + Math.random() * 5) + "s";
      confetti.style.animationDelay = Math.random() * 3 + "s";
      partyOverlay.appendChild(confetti);
    }

    for (let i = 0; i < 12; i++) {
      const burst = document.createElement("span");
      burst.className = "party-burst";
      burst.textContent = "🎉";
      burst.style.left = Math.random() * 90 + "%";
      burst.style.top = Math.random() * 80 + "%";
      burst.style.setProperty("--burst-x", (Math.random() * 300 - 150) + "px");
      burst.style.setProperty("--burst-y", (Math.random() * 300 - 150) + "px");
      partyOverlay.appendChild(burst);
    }

    document.getElementById("closeBirthdayParty").addEventListener("click", () => {
      partyOverlay.remove();
    });
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = birthdayTime - now;

    if (distance <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = "00";
      });
      launchBirthdayParty();
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    const values = { days, hours, minutes, seconds };

    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = String(value).padStart(2, "0");
    });
  }

  if (Date.now() >= birthdayTime) {
    launchBirthdayParty();
  } else {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }


  // ============================================================
  // 2. TWO-PAGE PERSONAL LETTER
  // ============================================================

  const letterPage = document.getElementById("letterPage");
  const pageLabel = document.getElementById("pageLabel");
  const previousPage = document.getElementById("prevPage");
  const nextPage = document.getElementById("nextPage");
  const pageDots = document.querySelectorAll(".page-dots i");

  const pages = [
    `
      <p>Happy Birthday, my love! ❤️</p>
      <p>I don't know how to put everything I feel into words, but I just want you to know how special you are to me.</p>
      <p>Tui amar life er emon ekta part hoye gechis je tor presence ta amar everyday life er sathe mishe geche.... Your smile, your random talks, your little mood swings, your laughter and even our silly fights mean so much to me.</p>
      <p>I know I'm not always the best at expressing my feelings or understanding everything the way I should. But I genuinely want to keep learning about you, understanding you and loving you in all the little ways that matter.</p>
    `,
    `
      <p>I hope you never stop being the person you are. Keep smiling, keep chasing your dreams and never compromise on the things that make you happy. I want to see you grow, achieve everything you wish for and be there to celebrate every little victory with you.</p>
      <p>Thank you for being a part of my life and giving me so many memories to cherish.</p>
      <p>I wish this year brings you endless happiness, success and peace.</p>
      <p><strong>Happy Birthday once again, my girl.</strong></p>
      <p>I love you so much. ❤️</p>
      <p><strong>Yours,<br>Puranjit ❤️</strong></p>
    `
  ];

  let currentPage = 0;

  function renderLetterPage() {
    if (!letterPage) return;

    letterPage.innerHTML = pages[currentPage];

    if (pageLabel) {
      pageLabel.textContent = `PAGE ${currentPage + 1} OF 2`;
    }

    if (previousPage) previousPage.disabled = currentPage === 0;
    if (nextPage) nextPage.disabled = currentPage === 1;

    pageDots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentPage);
    });
  }

  if (previousPage) {
    previousPage.addEventListener("click", () => {
      if (currentPage > 0) {
        currentPage--;
        playSound("pageTurn");
        renderLetterPage();
      }
    });
  }

  if (nextPage) {
    nextPage.addEventListener("click", () => {
      if (currentPage < pages.length - 1) {
        currentPage++;
        playSound("pageTurn");
        renderLetterPage();
      }
    });
  }

  renderLetterPage();


  // ============================================================
  // 3. WHY YOU'RE AMAZING - REASONS CAROUSEL
  // ============================================================

  const reasons = [
    {
      title: "1. Because you are YOU. ❤️",
      text: "I love you for the person you are, not for how you look, what you wear or how you behave."
    },
    {
      title: "2. Your smile. 💗",
      text: "Toke hashte dekhle honestly amar nijer mood tao bhalo hoye jay."
    },
    {
      title: "3. Your little details. 🌸",
      text: "Tor random talks, silly questions, mood swings and choto choto habits.... I love all of them."
    },
    {
      title: "4. Your individuality. 🦋",
      text: "I love that you have your own choices, opinions and dreams. I never want you to lose that."
    },
    {
      title: "5. Your honesty. ❤️",
      text: "You tell me what you feel, even when it's difficult to hear. And I value that."
    },
    {
      title: "6. The way you care. 🫶",
      text: "Tor care korar choto choto moments gulo amar kache onek special."
    },
    {
      title: "7. Your strength. 🌷",
      text: "I admire the way you stand by your thoughts and don't hesitate to express yourself."
    },
    {
      title: "8. The happiness you bring. ✨",
      text: "Even an ordinary day feels a little more special when I get to share it with you."
    },
    {
      title: "9. Because I can imagine a future with you. 💞",
      text: "I want more birthdays, more memories, more adventures and countless ordinary days together."
    },
    {
      title: "10. Because you deserve to be loved. 💌",
      text: "Not just on your birthday, not just on special occasions, but every single day. Toke bhalobashar jonno toke perfect hote hobe na.... you deserve love simply because you are you."
    }
  ];

  let reasonIndex = 0;

  const reasonText = document.getElementById("reasonText");
  const reasonCount = document.getElementById("reasonCount");
  const reasonPrevious = document.getElementById("reasonPrev");
  const reasonNext = document.getElementById("reasonNext");

  function renderReason() {
    if (!reasonText) return;

    const current = reasons[reasonIndex];

    reasonText.innerHTML = `
      <strong class="reason-title">${current.title}</strong>
      <span class="reason-description">${current.text}</span>
    `;

    if (reasonCount) {
      reasonCount.textContent =
        `${String(reasonIndex + 1).padStart(2, "0")} / ${reasons.length}`;
    }
  }

  function moveReason(direction) {
    playSound("swipe");
    reasonIndex =
      (reasonIndex + direction + reasons.length) % reasons.length;

    renderReason();
  }

  if (reasonPrevious) {
    reasonPrevious.addEventListener("click", () => moveReason(-1));
  }

  if (reasonNext) {
    reasonNext.addEventListener("click", () => moveReason(1));
  }

  renderReason();

  // Hover sound for the six memory photographs.
  document.querySelectorAll(".polaroid").forEach(card => {
    card.addEventListener("mouseenter", () => playSound("touch"));
  });

  // Give her enough time to read each reason
  if (reasonText) {
    setInterval(() => moveReason(1), 9000);
  }


  // ============================================================
  // 4. MINI GAMES
  // ============================================================

  const gamePanel = document.getElementById("gamePanel");
  const gameTabs = document.querySelectorAll(".game-tabs button");

  function showGame(name) {
    if (!gamePanel) return;

    gameTabs.forEach(button => {
      button.classList.toggle("active", button.dataset.game === name);
    });


    // GAME 1 - POP THE BALLOONS

    if (name === "pop") {
      const notes = [
        "Every day is a new beginning.",
        "Small steps every day lead to big changes.",
        "Believe in yourself a little more.",
        "Your future is created by what you do today, not tomorrow.",
        "Discipline today, freedom tomorrow.",
        "Be patient with yourself, nothing great takes time.",
        "Do what you can, with what you have, where you are.",
        "Don't stop until you're proud."
      ];

      const balloonColors = [
        "#f49ac2", "#f6c77e", "#b99be8", "#f5a6b5",
        "#a8c9ed", "#e8a0d0", "#f4b56f", "#d9a6ed"
      ];

      gamePanel.innerHTML = `
        <h3>Pop the Balloons</h3>
        <p>Every balloon is hiding a little message for you ❤️</p>

        <div class="balloon-game-grid">
          ${notes.map((note, index) => `
            <button class="balloon-game-balloon"
              type="button"
              data-index="${index}"
              style="--balloon-color:${balloonColors[index]}"
              aria-label="Pop balloon ${index + 1}">
              <span class="balloon-body">
                <span class="balloon-shine"></span>
              </span>
              <span class="balloon-string"></span>
            </button>
          `).join("")}
        </div>

        <div class="balloon-note-card" id="balloonNoteCard">
          <div class="note-card-content">
            <span class="note-decoration">💌</span>
            <p class="note-label">A LITTLE MESSAGE FOR YOU</p>
            <h3 id="balloonNoteText"></h3>
            <div class="note-heart">❤️</div>
            <button type="button" id="closeBalloonNote">
              Pop another balloon 💗
            </button>
          </div>
        </div>

        <div class="game-result" id="popCount">0 / 8 balloons popped</div>
      `;

      let popped = 0;

      const balloons = gamePanel.querySelectorAll(".balloon-game-balloon");
      const noteCard = document.getElementById("balloonNoteCard");
      const noteText = document.getElementById("balloonNoteText");
      const closeNote = document.getElementById("closeBalloonNote");
      const popCount = document.getElementById("popCount");

      balloons.forEach(balloon => {
        balloon.addEventListener("click", () => {
          if (balloon.disabled) return;

          balloon.disabled = true;
          balloon.classList.add("is-popping");
          playSound("balloonPop");

          const index = Number(balloon.dataset.index);
          const particles = ["✨", "💗", "💕", "⭐", "🎉"];

          particles.forEach((symbol, i) => {
            const particle = document.createElement("span");
            particle.className = "balloon-particle";
            particle.textContent = symbol;
            particle.style.setProperty("--particle-angle", `${i * 72}deg`);
            balloon.appendChild(particle);
          });

          setTimeout(() => {
            popped++;
            noteText.textContent = notes[index];
            noteCard.classList.add("show");
            popCount.textContent = `${popped} / 8 balloons popped`;
          }, 550);
        });
      });

      closeNote.addEventListener("click", () => {
        noteCard.classList.remove("show");
      });

      return;
    }


    // GAME 2 - CATCH THE GIFTS

    if (name === "catch") {
      const prizes = [
        "🧿", "😍", "🤧", "💜", "🧡",
        "💛", "❤️", "💦", "💅🏼", "🌹",
        "🌻", "🪻", "💐", "🌸", "🪼",
        "🦦", "🦋", "🍑", "🎀", "🎂"
      ];

      gamePanel.innerHTML = `
        <h3>Catch the Gifts 🎁</h3>
        <p>Catch all the cute little surprises before they disappear!</p>

        <div class="catch-area" id="catchArea"></div>

        <div class="catch-score" id="catchScore">
          💗 Score: 0
          <span class="catch-timer">60s</span>
        </div>

        <button class="game-action" id="startCatch" type="button">
          Start Catching! 💝
        </button>
      `;

      const area = document.getElementById("catchArea");
      const scoreDisplay = document.getElementById("catchScore");
      const startButton = document.getElementById("startCatch");

      let score = 0;
      let secondsLeft = 60;
      let spawnTimer = null;
      let clockTimer = null;
      let playing = false;

      function updateScore() {
        scoreDisplay.innerHTML = `
          💗 Score: ${score}
          <span class="catch-timer">${secondsLeft}s</span>
        `;
      }

      function spawnPrize() {
        if (!playing) return;

        const emoji = prizes[Math.floor(Math.random() * prizes.length)];
        const item = document.createElement("button");

        item.type = "button";
        item.className = "falling-item";
        item.textContent = emoji;
        item.setAttribute("aria-label", `Catch ${emoji}`);
        item.style.left = `${5 + Math.random() * 82}%`;
        item.style.animationDuration = `${3.5 + Math.random() * 1.5}s`;

        area.appendChild(item);

        item.addEventListener("click", () => {
          if (!playing || item.classList.contains("caught")) return;

          item.classList.add("caught");
          score++;
          updateScore();

          const sparkle = document.createElement("span");
          sparkle.className = "catch-sparkle";
          sparkle.textContent = "✨ +1";
          item.appendChild(sparkle);

          setTimeout(() => item.remove(), 250);
        });

        item.addEventListener("animationend", () => item.remove());
      }

      function endGame() {
        playing = false;
        clearInterval(spawnTimer);
        clearInterval(clockTimer);

        area.querySelectorAll(".falling-item").forEach(item => item.remove());

        scoreDisplay.innerHTML = `💗 Final Score: ${score}`;
        startButton.disabled = false;
        startButton.textContent = "Play Again 💝";

        const result = document.createElement("p");
        result.className = "catch-final-message";
        result.textContent = score >= 15
          ? "Wow! You're a little catching superstar! 💖"
          : "So cute! Let's try again, sweetheart! 🌸";

        gamePanel.appendChild(result);
      }

      startButton.addEventListener("click", () => {
        if (playing) return;

        score = 0;
        secondsLeft = 60;
        playing = true;
        area.innerHTML = "";

        startButton.disabled = true;
        startButton.textContent = "Catching... 💗";

        updateScore();
        spawnPrize();
        spawnTimer = setInterval(spawnPrize, 650);

        clockTimer = setInterval(() => {
          secondsLeft--;
          updateScore();

          if (secondsLeft <= 0) endGame();
        }, 1000);
      });

      return;
    }


    // GAME 3 - MEMORY MATCH

    if (name === "match") {
      const icons = ["🌹", "💝", "🧸", "⭐", "🎂", "💌"];
      const cards = [...icons, ...icons].sort(() => Math.random() - 0.5);

      gamePanel.innerHTML = `
        <h3>Memory Match 💗</h3>
        <p>Flip two cards at a time and find all six matching pairs.</p>

        <div class="match-grid">
          ${cards.map((value, index) => `
            <button type="button"
              class="memory-card"
              data-value="${value}"
              data-index="${index}"
              aria-label="Hidden memory card">
              <span class="memory-card-back">
                <span>✿</span>
                <span>♡</span>
                <span>✿</span>
              </span>
              <span class="memory-card-face">${value}</span>
            </button>
          `).join("")}
        </div>

        <div class="game-result" id="matchStatus">
          0 / 6 pairs found
        </div>
      `;

      let firstCard = null;
      let locked = false;
      let matches = 0;

      gamePanel.querySelectorAll(".memory-card").forEach(button => {
        button.addEventListener("click", () => {
          if (
            locked ||
            button.classList.contains("flipped") ||
            button.classList.contains("matched")
          ) return;

          button.classList.add("flipped");

          if (!firstCard) {
            firstCard = button;
            return;
          }

          const secondCard = button;
          locked = true;

          if (firstCard.dataset.value === secondCard.dataset.value) {
            playSound("matchCorrect");
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");
            matches++;

            firstCard = null;
            locked = false;

            const status = document.getElementById("matchStatus");

            if (status) {
              status.textContent = matches === 6
                ? "You found all the pairs! You're amazing! ❤️"
                : `${matches} / 6 pairs found`;
            }
          } else {
            playSound("matchWrong");
            setTimeout(() => {
              firstCard.classList.remove("flipped");
              secondCard.classList.remove("flipped");
              firstCard = null;
              locked = false;
            }, 900);
          }
        });
      });

      return;
    }


    // GAME 4 - BIRTHDAY SPIN
    // Weighted date ideas. Percentages total exactly 100%.

    if (name === "spin") {
      const dateIdeas = [
        {
          title: "Time Zone — South City Mall 🛍️",
          detail: "A playful mall date with games, window-shopping and a little treat together.",
          budget: "Keep the games and snacks within our ₹1,000 plan.",
          weight: 30,
          color: "#F3A9C7"
        },
        {
          title: "Raj Spanish Cafe ☕",
          detail: "A cosy café date, cute pictures and a long conversation with you.",
          budget: "Choose from the menu together and keep the bill near ₹1,000.",
          weight: 30,
          color: "#E9B96E"
        },
        {
          title: "Go-Karting Date 🏎️",
          detail: "A little friendly race. Winner gets bragging rights and the loser owes a treat!",
          budget: "Check the current session price first; this may go over ₹1,000 for two.",
          weight: 5,
          color: "#A994E8"
        },
        {
          title: "Cycling Date 🚲",
          detail: "Ride together, enjoy the breeze and stop for chai or a snack afterwards.",
          budget: "Rental and snack costs depend on the location.",
          weight: 5,
          color: "#83C9B5"
        },
        {
          title: "A Drink Date 🥤",
          detail: "Dress up a little and enjoy a refreshing drink together at a hotel café.",
          budget: "Check the menu beforehand and choose a place that fits ₹1,000 for two.",
          weight: 10,
          color: "#F28D72"
        },
        {
          title: "Sunset at Prinsep Ghat 🌅",
          detail: "Watch the sky change colours by the river, take pictures and share some street-food snacks.",
          budget: "A relaxed low-cost plan; travel is separate.",
          weight: 10,
          color: "#91AEEB"
        },
        {
          title: "Bike Ride Date 🏍️",
          detail: "A scenic ride together with a spontaneous stop for chai and something yummy.",
          budget: "Plan the route and fuel/snacks around our ₹1,000 budget.",
          weight: 10,
          color: "#D9A5DF"
        }
      ];

      const segmentCenters = [];
      const segmentStops = [];
      let cumulativeAngle = 0;

      dateIdeas.forEach(idea => {
        const segmentAngle = idea.weight * 3.6;
        segmentCenters.push(cumulativeAngle + segmentAngle / 2);
        segmentStops.push(
          `${idea.color} ${cumulativeAngle}deg ${cumulativeAngle + segmentAngle}deg`
        );
        cumulativeAngle += segmentAngle;
      });

      gamePanel.innerHTML = `
        <h3>Our Birthday Date Spinner 💗</h3>
        <p>Spin for a surprise date idea. The wheel keeps its secrets until it stops!</p>

        <div class="date-wheel-wrap">
          <div class="wheel-pointer" aria-hidden="true"></div>
          <div class="date-wheel" id="dateWheel"
            role="img" aria-label="A colourful mystery date wheel">
            <div class="wheel-center">💗</div>
          </div>
        </div>

        <div class="date-result" id="dateResult" aria-live="polite">
          <strong>Your birthday surprise is waiting...</strong>
          <span>Give the wheel a spin and let fate decide ✨</span>
        </div>

        <button class="game-action date-spin-button" id="spinDate" type="button">
          ✨ Spin the Wheel
        </button>

        <p class="date-budget-note">
          Seven possible dates · Your planned budget is ₹1,000 for two where possible.
          Some activities may cost more; check prices before heading out.
        </p>

        <div class="date-reveal-overlay" id="dateReveal" aria-hidden="true">
          <article class="date-reveal-card" role="dialog"
            aria-modal="true" aria-labelledby="dateRevealTitle">
            <div class="date-reveal-sparkles">✦　💗　✦</div>
            <p class="date-result-kicker">THE WHEEL HAS CHOSEN...</p>
            <h3 id="dateRevealTitle">Your date idea</h3>
            <p id="dateRevealDetail"></p>
            <b id="dateRevealBudget"></b>
            <p class="date-love">A little date, a lot of memories. ❤️</p>
            <button class="game-action" id="closeDateReveal" type="button">
              Aww, let's spin again 💕
            </button>
          </article>
        </div>
      `;

      const wheel = document.getElementById("dateWheel");
      const spinButton = document.getElementById("spinDate");
      const result = document.getElementById("dateResult");
      const reveal = document.getElementById("dateReveal");
      const closeReveal = document.getElementById("closeDateReveal");
      const revealTitle = document.getElementById("dateRevealTitle");
      const revealDetail = document.getElementById("dateRevealDetail");
      const revealBudget = document.getElementById("dateRevealBudget");

      wheel.style.background =
        `conic-gradient(from 0deg, ${segmentStops.join(", ")})`;

      let currentRotation = 0;
      let spinning = false;

      function pickWeightedDate() {
        const roll = Math.random() * 100;
        let runningTotal = 0;

        for (let i = 0; i < dateIdeas.length; i++) {
          runningTotal += dateIdeas[i].weight;
          if (roll < runningTotal) return i;
        }

        return dateIdeas.length - 1;
      }

      function hideReveal() {
        reveal.classList.remove("show");
        reveal.setAttribute("aria-hidden", "true");
      }

      closeReveal.addEventListener("click", hideReveal);

      spinButton.addEventListener("click", () => {
        if (spinning) return;

        hideReveal();
        spinning = true;
        startLoopSound("spin");
        spinButton.disabled = true;
        spinButton.textContent = "Spinning... 💫";

        result.innerHTML = `
          <strong>Making a little birthday magic...</strong>
          <span>Your surprise is on its way 💕</span>
        `;

        const chosenIndex = pickWeightedDate();
        const chosen = dateIdeas[chosenIndex];

        const targetAngle =
          (360 - segmentCenters[chosenIndex] + 360) % 360;

        const currentAngle =
          ((currentRotation % 360) + 360) % 360;

        const alignmentTurn =
          (targetAngle - currentAngle + 360) % 360;

        currentRotation += (360 * 6) + alignmentTurn;
        wheel.style.transform = `rotate(${currentRotation}deg)`;

        let completed = false;

        const finishSpin = event => {
          if (event && event.propertyName !== "transform") return;
          if (completed) return;

          completed = true;
          stopLoopSound("spin");
          wheel.removeEventListener("transitionend", finishSpin);

          result.innerHTML = `
            <strong>It's a surprise! 💗</strong>
            <span>Your birthday date idea is ready to reveal.</span>
          `;

          revealTitle.textContent = chosen.title;
          revealDetail.textContent = chosen.detail;
          revealBudget.textContent = chosen.budget;

          reveal.classList.add("show");
          reveal.setAttribute("aria-hidden", "false");

          spinButton.disabled = false;
          spinButton.textContent = "💗 Spin Again";
          spinning = false;
        };

        wheel.addEventListener("transitionend", finishSpin);

        setTimeout(() => {
          finishSpin({ propertyName: "transform" });
        }, 2000);
      });

      return;
    }

    // GAME 5 - SCRATCH CARD
    if (name === "scratch") {

      gamePanel.innerHTML = `
        <h3>Scratch to Reveal a Surprise 💌</h3>
        <p>Scratch at least half to discover your birthday message!</p>

        <div class="scratch-wrapper" id="scratchWrapper">
          <div class="scratch-message" id="scratchMessage">
            <div class="scratch-hearts">💗 ✨ 💗</div>
            <h3>Surprise, my love! ❤️</h3>

            <p>
              If you're reading this, you've just scratched your way to a
              little reminder of how special you are to me. Among all the
              people I've met, you're the one who makes my world a little
              more beautiful. I love your smile, your silly talks, your
              little habits and everything that makes you YOU. You don't
              have to be perfect or do anything special to deserve all the
              love in this world. I hope you always feel cherished,
              appreciated and loved.
            </p>

            <strong>
              Happy Birthday, my favourite girl! I'll choose you,
              again and again. ❤️
            </strong>
          </div>

          <canvas id="scratchCanvas"></canvas>
        </div>

        <div class="scratch-progress">
          <span id="scratchPercent">0% scratched</span>
          <div class="scratch-progress-track">
            <div id="scratchProgressBar"></div>
          </div>
        </div>

        <button id="scratchReset" type="button">
          Try Again ❤️
        </button>
      `;

      const scratchCanvas = document.getElementById("scratchCanvas");
      const scratchWrapper = document.getElementById("scratchWrapper");
      const scratchPercent = document.getElementById("scratchPercent");
      const scratchProgressBar = document.getElementById("scratchProgressBar");
      const scratchReset = document.getElementById("scratchReset");

      const ctx = scratchCanvas.getContext("2d", {
        willReadFrequently: true
      });

      let isScratching = false;
      let hasRevealed = false;
      let checkCounter = 0;

      function setupScratchCard() {
        const rect = scratchWrapper.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        scratchCanvas.width = Math.round(rect.width * dpr);
        scratchCanvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = "source-over";

        const gradient = ctx.createLinearGradient(
          0, 0, rect.width, rect.height
        );

        gradient.addColorStop(0, "#e8b86d");
        gradient.addColorStop(0.5, "#f2c5d8");
        gradient.addColorStop(1, "#d9a5ed");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, rect.width, rect.height);

        ctx.fillStyle = "rgba(255,255,255,.35)";
        ctx.font = "bold 25px Georgia";
        ctx.textAlign = "center";
        ctx.fillText("♥ SCRATCH HERE ♥", rect.width / 2, rect.height / 2);

        ctx.font = "15px Georgia";
        ctx.fillText(
          "A little surprise awaits you...",
          rect.width / 2,
          rect.height / 2 + 35
        );

        ctx.globalCompositeOperation = "destination-out";

        scratchCanvas.classList.remove("revealed");
        hasRevealed = false;
        isScratching = false;
        checkCounter = 0;

        scratchPercent.textContent = "0% scratched";
        scratchProgressBar.style.width = "0%";
      }

      function getPosition(event) {
        const rect = scratchCanvas.getBoundingClientRect();

        return {
          x: event.clientX - rect.left,
          y: event.clientY - rect.top
        };
      }

      function scratchAt(x, y) {
        if (hasRevealed) return;

        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.fill();

        checkCounter++;

        if (checkCounter % 5 === 0) {
          checkScratchProgress();
        }
      }

      function checkScratchProgress() {
        if (hasRevealed) return;

        const width = scratchCanvas.width;
        const height = scratchCanvas.height;

        const pixels = ctx.getImageData(
          0, 0, width, height
        ).data;

        let transparentPixels = 0;
        const totalPixels = width * height;

        for (let i = 3; i < pixels.length; i += 16) {
          if (pixels[i] < 128) {
            transparentPixels++;
          }
        }

        const percentage = Math.min(
          100,
          Math.round((transparentPixels / (totalPixels / 4)) * 100)
        );

        scratchPercent.textContent = percentage + "% scratched";
        scratchProgressBar.style.width = percentage + "%";

        if (percentage >= 20) {
          revealScratchMessage();
        }
      }

      function revealScratchMessage() {
        if (hasRevealed) return;

        hasRevealed = true;
        isScratching = false;
        stopLoopSound("scratch");
        playSound("reveal");

        scratchCanvas.classList.add("revealed");
        scratchPercent.textContent = "Surprise revealed! ❤️";
        scratchProgressBar.style.width = "100%";
      }

      scratchCanvas.addEventListener("pointerdown", event => {
        if (hasRevealed) return;

        isScratching = true;
        startLoopSound("scratch");
        scratchCanvas.setPointerCapture(event.pointerId);

        const pos = getPosition(event);
        scratchAt(pos.x, pos.y);
      });

      scratchCanvas.addEventListener("pointermove", event => {
        if (!isScratching || hasRevealed) return;

        const pos = getPosition(event);
        scratchAt(pos.x, pos.y);
      });

      scratchCanvas.addEventListener("pointerup", () => {
        isScratching = false;
        stopLoopSound("scratch");
        checkScratchProgress();
      });

      scratchCanvas.addEventListener("pointercancel", () => {
        isScratching = false;
        stopLoopSound("scratch");
      });

      scratchCanvas.addEventListener("lostpointercapture", () => {
        isScratching = false;
        stopLoopSound("scratch");
      });

      scratchReset.addEventListener("click", () => {
        stopLoopSound("scratch");
        setupScratchCard();
      });

      setupScratchCard();

      return;
    }
  }

  // Connect the five game tabs and load the first game.
  gameTabs.forEach(button => {
    button.addEventListener("click", () => {
      showGame(button.dataset.game);
    });
  });

  showGame("pop");

  // ============================================================
  // 5. OPEN WHEN... ENVELOPE MODAL
  // ============================================================

  const modal = document.getElementById("modal");
  const closeModalButton = document.getElementById("closeModal");

  document.querySelectorAll(".envelope").forEach(button => {
    button.addEventListener("click", () => {
      playSound("click");
      const title = document.getElementById("modalTitle");
      const message = document.getElementById("modalText");

      if (title) {
        title.textContent = button.dataset.title || "A little note";
      }

      if (message) {
        message.textContent = button.dataset.msg || "";
      }

      if (modal) {
        modal.classList.add("show");
      }
    });
  });

  function closeModal() {
    if (modal) modal.classList.remove("show");
  }

  if (closeModalButton) {
    closeModalButton.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });


  // ============================================================
  // 6. HEART THAT FOLLOWS THE CURSOR
  // ============================================================

  const cursorHeart = document.querySelector(".cursor-heart");
  let lastTrailTime = 0;

  if (cursorHeart) {
    document.addEventListener("mousemove", event => {
      cursorHeart.style.left = `${event.clientX}px`;
      cursorHeart.style.top = `${event.clientY}px`;
      cursorHeart.style.opacity = "1";

      if (Date.now() - lastTrailTime > 100) {
        lastTrailTime = Date.now();

        const trailHeart = document.createElement("span");
        trailHeart.textContent = "♥";

        trailHeart.style.cssText = `
          position: fixed;
          left: ${event.clientX}px;
          top: ${event.clientY}px;
          color: #ff70a8;
          pointer-events: none;
          z-index: 98;
          animation: heartTrail 0.8s forwards;
          font-size: ${10 + Math.random() * 9}px;
        `;

        document.body.appendChild(trailHeart);
        setTimeout(() => trailHeart.remove(), 850);
      }
    });

    document.addEventListener("mouseleave", () => {
      cursorHeart.style.opacity = "0";
    });
  }

// ==========================================
// BIRTHDAY WISHES - MULTIPLE VOICE NOTES
// ==========================================

// EDIT THIS LIST TO ADD YOUR FRIENDS

const birthdayVoices = [
  {
    name: "ℳ𝒾ℴ 𝓂𝒶𝓇𝒾𝓉ℴ♾️",
    caption: "A special birthday wish ❤️",
    audio: "assets/voice/Puranjit Happy birthday.m4a",
    avatar: "assets/images/voice-avatars/puranjit.jpg",
    icon: "🎙️"
  },
  {
  name: "Someone Special",
  caption: "A birthday wish from someone who means a lot 💗",
  audio: "assets/voice/Anonymous.m4a",
  avatar: "",
  icon: "💗"
},
{
  name: "Ritika",
  caption: "A special birthday wish for you 💗",
  audio: "assets/voice/Ritika.m4a",
  avatar: "assets/images/voice-avatars/Ritika.jpg.jpeg",
  icon: "💗"
},
  {
  name: "Bristi",
  caption: "A special birthday wish 💗",
  audio: "assets/voice/Bristi.m4a",
  avatar: "assets/images/voice-avatars/Bristi.jpg",
  icon: "🌸"
},
  {
    name: "Swastika",
    caption: "A special birthday message 🌸",
    audio: "assets/voice/Swastika.m4a",
    avatar: "assets/images/voice-avatars/Sawastika.jpg",
    icon: "🌷"
  },
  {
    name: "Trinanjana",
    caption: "Wishing you the happiest birthday 🌸",
    audio: "assets/voice/Trinanjana.m4a",
    avatar: "assets/images/voice-avatars/Trinanjana.jpg",
    icon: "🌷"
  },
  {
    name: "Koyel",
    caption: "A little birthday surprise 🎂",
    audio: "assets/voice/Koyel.m4a",
    avatar: "assets/images/voice-avatars/Koyel.jpg",
    icon: "🧸"
  },
  {
    name: "Bhumika",
    caption: "Sending you lots of love 💗",
    audio: "assets/voice/Bhumika.m4a",
    avatar: "assets/images/voice-avatars/Bhumika.jpg",
    icon: "💝"
  },
  {
    name: "ঐHelios & Luna",
    caption: "A special birthday wish from both of you 💗",
    audio: "assets/voice/Helios & Luna.m4a",
    avatar: "assets/images/voice-avatars/Helios & Luna.jpg",
    icon: "🌙"
  },

];

const voiceAudio = document.getElementById("voiceAudio");
const voicePlay = document.getElementById("voicePlay");
const voiceRestart = document.getElementById("voiceRestart");
const voiceMute = document.getElementById("voiceMute");
const voiceSeek = document.getElementById("voiceSeek");

const voiceName = document.getElementById("voicePersonName");
const voiceCaption = document.getElementById("voicePersonCaption");
const voiceAvatar = document.getElementById("voiceAvatar");
const voiceDuration = document.getElementById("voiceDuration");
const voiceCircle = document.getElementById("voiceCircle");
const voicePercent = document.getElementById("voicePercent");
const voiceStatus = document.getElementById("voiceStatus");
const voiceCounter = document.getElementById("voiceCounter");
const voicePrev = document.getElementById("voicePrev");
const voiceNext = document.getElementById("voiceNext");
const voicePlayer = document.querySelector(".voice-player");

let currentVoiceIndex = 0;

function formatVoiceTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function updateVoiceProgress() {
  if (!voiceAudio) return;

  const duration = voiceAudio.duration || 0;
  const current = voiceAudio.currentTime || 0;

  const percentage = duration
    ? (current / duration) * 100
    : 0;

  voiceSeek.value = percentage;

  voiceDuration.textContent =
    `${formatVoiceTime(current)} / ${formatVoiceTime(duration)}`;

  voicePercent.textContent = `${Math.round(percentage)}%`;

  voiceCircle.style.background = `
    radial-gradient(circle, #24172e 60%, transparent 62%),
    conic-gradient(#dba6d7 ${percentage}%, #4b3658 ${percentage}%)
  `;
}

function loadBirthdayVoice(index) {
  if (!birthdayVoices.length) return;

  currentVoiceIndex = Math.max(
    0,
    Math.min(index, birthdayVoices.length - 1)
  );

  const person = birthdayVoices[currentVoiceIndex];

  voiceAudio.pause();
  voiceAudio.src = person.audio;
  voiceAudio.load();

  voiceName.textContent = person.name;
  voiceCaption.textContent = person.caption;
  voiceAvatar.textContent = person.icon;voiceAvatar.innerHTML = "";

if (person.avatar) {
  const avatarImage = document.createElement("img");
  avatarImage.src = person.avatar;
  avatarImage.alt = person.name;
  avatarImage.className = "voice-avatar-image";

  avatarImage.onerror = () => {
    voiceAvatar.textContent = person.icon || "🎙️";
  };

  voiceAvatar.appendChild(avatarImage);
} else {
  voiceAvatar.textContent = person.icon || "🎙️";
}

  voiceCounter.textContent =
    `${String(currentVoiceIndex + 1).padStart(2, "0")} / ${String(birthdayVoices.length).padStart(2, "0")}`;

  voicePrev.disabled = currentVoiceIndex === 0;
  voiceNext.disabled =
    currentVoiceIndex === birthdayVoices.length - 1;

  voicePlay.textContent = "▶";
  voicePlayer.classList.remove("is-playing");

  voiceStatus.textContent = "READY TO LISTEN";
  voiceDuration.textContent = "0:00 / 0:00";
  voiceSeek.value = 0;
  voicePercent.textContent = "0%";

  updateVoiceProgress();
}

if (
  voiceAudio &&
  voicePlay &&
  voiceRestart &&
  voiceMute &&
  voiceSeek &&
  voicePrev &&
  voiceNext
) {

  // Previous person
  voicePrev.addEventListener("click", () => {
    if (currentVoiceIndex > 0) {
      loadBirthdayVoice(currentVoiceIndex - 1);
    }
  });

  // Next person
  voiceNext.addEventListener("click", () => {
    if (currentVoiceIndex < birthdayVoices.length - 1) {
      loadBirthdayVoice(currentVoiceIndex + 1);
    }
  });

  // Play and pause
  voicePlay.addEventListener("click", async () => {
    if (voiceAudio.paused) {
      try {
        await voiceAudio.play();
      } catch (error) {
        voiceStatus.textContent = "CHECK THE AUDIO FILE";
      }
    } else {
      voiceAudio.pause();
    }
  });

  // Restart
  voiceRestart.addEventListener("click", () => {
    voiceAudio.currentTime = 0;

    voiceAudio.play().catch(() => {
      voiceStatus.textContent = "PRESS PLAY TO LISTEN";
    });
  });

  // Mute
  voiceMute.addEventListener("click", () => {
    voiceAudio.muted = !voiceAudio.muted;
    voiceMute.textContent = voiceAudio.muted ? "×" : "◖";
  });

  // Seek
  voiceSeek.addEventListener("input", () => {
    if (voiceAudio.duration) {
      voiceAudio.currentTime =
        (Number(voiceSeek.value) / 100) * voiceAudio.duration;
    }
  });

  // Audio events
  voiceAudio.addEventListener("loadedmetadata", updateVoiceProgress);
  voiceAudio.addEventListener("timeupdate", updateVoiceProgress);

  voiceAudio.addEventListener("play", () => {
    voicePlay.textContent = "Ⅱ";
    voicePlayer.classList.add("is-playing");
    voiceStatus.textContent = "PLAYING WITH LOVE";
  });

  voiceAudio.addEventListener("pause", () => {
    voicePlay.textContent = "▶";
    voicePlayer.classList.remove("is-playing");

    if (!voiceAudio.ended) {
      voiceStatus.textContent = "PAUSED";
    }
  });

  voiceAudio.addEventListener("ended", () => {
    voicePlay.textContent = "▶";
    voicePlayer.classList.remove("is-playing");
    voiceStatus.textContent = "THANK YOU FOR LISTENING ❤️";
  });

  voiceAudio.addEventListener("error", () => {
    voiceStatus.textContent = "AUDIO FILE NOT FOUND";
  });

  // Load first person's recording
  loadBirthdayVoice(0);
}

// ==========================================
// FUTURE LETTER - CLICK ENVELOPE TO OPEN
// ==========================================

const futureLetterScene = document.getElementById("futureLetterScene");
const futureEnvelope = document.getElementById("futureEnvelope");
const futurePaper = document.getElementById("futurePaper");
const futureInstruction = document.getElementById("futureInstruction");

function toggleFutureLetter() {
  if (!futureLetterScene) return;

  const isOpen = futureLetterScene.classList.toggle("is-open");

  if (isOpen) {
    playSound("envelopeOpen");
  }

  if (futureEnvelope) {
    futureEnvelope.setAttribute("aria-expanded", String(isOpen));
  }

  if (futureInstruction) {
    futureInstruction.textContent = isOpen
      ? "YOUR LETTER IS OPEN ❤️"
      : "CLICK TO OPEN YOUR LETTER";
  }
}

if (futureEnvelope) {
  futureEnvelope.addEventListener("click", toggleFutureLetter);

  futureEnvelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFutureLetter();
    }
  });
}

if (futurePaper) {
  futurePaper.addEventListener("click", toggleFutureLetter);
}

  const trailStyle = document.createElement("style");

  trailStyle.textContent = `
    @keyframes heartTrail {
      to {
        transform: translateY(-25px) scale(.2);
        opacity: 0;
      }
    }
  `;

  document.head.appendChild(trailStyle);
});