/* ═══════════════════════════════════════════════
   BREAKING BAD APP — Interactive Logic
   Depends on data.js (loaded first)
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ══════════ MODAL SYSTEM ══════════
    const modal = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');

    window.openModal = function (html) {
        modalBody.innerHTML = html;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function () {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ══════════ CHARACTER CARDS ══════════
    document.querySelectorAll('.char-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const key = card.dataset.key;
            const c = CHARACTERS[key];
            if (!c) return;

            const momentsHTML = c.moments.map(m =>
                `<li><span class="moment-dot"></span>${m}</li>`
            ).join('');

            openModal(`
                <div class="modal-character">
                    <div class="modal-char-header">
                        <img src="${c.img}" alt="${c.name}">
                        <div class="modal-char-title">
                            <div class="modal-element-box">
                                <span class="me-num">${c.number}</span>
                                <span class="me-sym">${c.element}</span>
                            </div>
                            <h2>${c.name}</h2>
                            <p class="modal-alias">"${c.alias}"</p>
                            <p class="modal-status ${c.status === 'Deceased' ? 'dead' : 'alive'}">${c.status}</p>
                        </div>
                    </div>
                    <div class="modal-char-body">
                        <p class="modal-role">${c.role}</p>
                        <p class="modal-desc">${c.desc}</p>
                        <h4>Key Moments</h4>
                        <ul class="moments-list">${momentsHTML}</ul>
                    </div>
                </div>
            `);
        });
    });

    // ══════════ SEASON CARDS ══════════
    document.querySelectorAll('.season-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const sNum = parseInt(card.dataset.season);
            const s = EPISODES[sNum];
            if (!s) return;

            const epsHTML = s.episodes.map(ep => {
                const ratingColor = ep.rating >= 9.5 ? 'crystal' : ep.rating >= 9.0 ? 'high' : 'normal';
                return `
                    <div class="ep-row">
                        <div class="ep-number">E${String(ep.ep).padStart(2, '0')}</div>
                        <div class="ep-info">
                            <h4>${ep.title}</h4>
                            <p>${ep.desc}</p>
                        </div>
                        <div class="ep-rating ${ratingColor}">
                            <span class="rating-num">${ep.rating.toFixed(1)}</span>
                            <span class="rating-label">IMDB</span>
                            <div class="rating-bar"><div class="rating-fill" style="width:${ep.rating * 10}%"></div></div>
                        </div>
                    </div>
                `;
            }).join('');

            openModal(`
                <div class="modal-season">
                    <div class="modal-season-header">
                        <span class="batch-badge">BATCH 0${sNum}</span>
                        <h2>${s.title}</h2>
                        <p class="modal-season-year">${s.year} · ${s.episodes.length} Episodes</p>
                    </div>
                    <div class="modal-season-body">
                        ${epsHTML}
                    </div>
                </div>
            `);
        });
    });

    // ══════════ SCIENCE SECTION RENDER ══════════
    const scienceGrid = document.getElementById('science-grid');
    if (scienceGrid) {
        scienceGrid.innerHTML = SCIENCE_DATA.map((item, i) => `
            <div class="science-card" style="animation-delay:${i * 0.1}s">
                <div class="sci-icon">${item.icon}</div>
                <h3>${item.title}</h3>
                <p class="sci-formula">${item.formula}</p>
                <p class="sci-desc">${item.desc}</p>
                <div class="sci-accuracy">
                    <span class="accuracy-label">SCIENTIFIC ACCURACY:</span>
                    <p>${item.accuracy}</p>
                </div>
            </div>
        `).join('');
    }

    // ══════════ AI CHATBOT (OpenRouter via Supabase Edge Function) ══════════
    const EDGE_FN_URL = 'https://vepykgxbuskywaogojty.supabase.co/functions/v1/bb-chat';
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    let conversationHistory = [];

    function addChatMessage(text, sender) {
        // Remove typing indicator if present
        const typing = chatMessages.querySelector('.typing-indicator');
        if (typing) typing.remove();

        const div = document.createElement('div');
        div.className = `chat-msg ${sender}`;
        div.innerHTML = `<div class="msg-bubble">${text}</div>`;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTyping() {
        const div = document.createElement('div');
        div.className = 'chat-msg bot typing-indicator';
        div.innerHTML = `<div class="msg-bubble typing-dots"><span>.</span><span>.</span><span>.</span></div>`;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Fallback to pattern matching if API fails
    function getLocalResponse(input) {
        const lower = input.toLowerCase();
        if (lower.match(/\b(hi|hello|hey|sup|yo|what's up)\b/)) return CHATBOT_KNOWLEDGE.greetings[Math.floor(Math.random() * CHATBOT_KNOWLEDGE.greetings.length)];
        if (lower.match(/\b(walter|walt|mr\.?\s?white|heisenberg)\b/) && !lower.match(/jr|junior|flynn|skyler|wife/)) return CHATBOT_KNOWLEDGE.walter;
        if (lower.match(/\b(jesse|pinkman)\b/)) return CHATBOT_KNOWLEDGE.jesse;
        if (lower.match(/\b(gus|fring|gustavo|pollos|chicken)\b/)) return CHATBOT_KNOWLEDGE.gus;
        if (lower.match(/\b(hank|schrader|dea|asac)\b/)) return CHATBOT_KNOWLEDGE.hank;
        if (lower.match(/\b(saul|goodman|jimmy|mcgill|lawyer)\b/)) return CHATBOT_KNOWLEDGE.saul;
        if (lower.match(/\b(skyler|wife|mrs\.?\s?white)\b/)) return CHATBOT_KNOWLEDGE.skyler;
        if (lower.match(/\b(mike|ehrmantraut|fixer|cleaner)\b/)) return CHATBOT_KNOWLEDGE.mike;
        if (lower.match(/\b(end|ending|finale|last|felina|die|dies)\b/)) return CHATBOT_KNOWLEDGE.ending;
        if (lower.match(/\b(blue|meth|crystal|purity|cook|drug)\b/)) return CHATBOT_KNOWLEDGE.bluesky;
        if (lower.match(/\b(ricin|poison|castor|lily)\b/)) return CHATBOT_KNOWLEDGE.ricin;
        if (lower.match(/\b(better call|prequel|bcs)\b/)) return CHATBOT_KNOWLEDGE.betterCallSaul;
        if (lower.match(/\b(el camino|movie|film|alaska)\b/)) return CHATBOT_KNOWLEDGE.elCamino;
        return CHATBOT_KNOWLEDGE.default;
    }

    async function getAIResponse(message) {
        try {
            const res = await fetch(EDGE_FN_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message,
                    history: conversationHistory.slice(-10)
                })
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();
            if (data.reply) {
                return data.reply;
            }
            throw new Error('No reply in response');
        } catch (err) {
            console.warn('AI API unavailable, using fallback:', err.message);
            return getLocalResponse(message);
        }
    }

    async function handleChatSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Disable input while processing
        chatInput.disabled = true;
        chatSend.disabled = true;

        addChatMessage(text, 'user');
        chatInput.value = '';

        // Track user message in history
        conversationHistory.push({ role: 'user', content: text });

        // Show typing indicator
        showTyping();

        // Get AI response
        const reply = await getAIResponse(text);

        // Track bot reply in history
        conversationHistory.push({ role: 'assistant', content: reply });

        addChatMessage(reply, 'bot');

        // Re-enable input
        chatInput.disabled = false;
        chatSend.disabled = false;
        chatInput.focus();
    }

    if (chatSend) chatSend.addEventListener('click', handleChatSend);
    if (chatInput) chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !chatInput.disabled) handleChatSend();
    });

    // Initial greeting
    if (chatMessages) {
        setTimeout(() => addChatMessage("Yo! I'm the <strong>Heisenberg Bot</strong>, powered by AI. Ask me anything about Breaking Bad, Better Call Saul, or El Camino. <em>I am the one who answers.</em>", 'bot'), 500);
    }

    // ══════════ QUIZ ══════════
    let quizQuestions = [];
    let currentQ = 0;
    let score = 0;
    const quizArea = document.getElementById('quiz-area');
    const quizStart = document.getElementById('quiz-start');

    function shuffleArray(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function startQuiz() {
        quizQuestions = shuffleArray(QUIZ_QUESTIONS).slice(0, 10);
        currentQ = 0;
        score = 0;
        showQuestion();
        if (quizStart) quizStart.style.display = 'none';
    }

    function showQuestion() {
        const q = quizQuestions[currentQ];
        quizArea.innerHTML = `
            <div class="quiz-progress">Question ${currentQ + 1} / ${quizQuestions.length}</div>
            <div class="quiz-q">${q.q}</div>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <button class="quiz-opt" data-idx="${i}">${opt}</button>
                `).join('')}
            </div>
            <div class="quiz-score-bar">Purity: ${score}/${quizQuestions.length}</div>
        `;
        quizArea.querySelectorAll('.quiz-opt').forEach(btn => {
            btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.idx)));
        });
    }

    function handleAnswer(idx) {
        const q = quizQuestions[currentQ];
        const buttons = quizArea.querySelectorAll('.quiz-opt');
        buttons.forEach(btn => {
            btn.disabled = true;
            const bIdx = parseInt(btn.dataset.idx);
            if (bIdx === q.answer) btn.classList.add('correct');
            if (bIdx === idx && idx !== q.answer) btn.classList.add('wrong');
        });
        if (idx === q.answer) score++;

        setTimeout(() => {
            currentQ++;
            if (currentQ < quizQuestions.length) {
                showQuestion();
            } else {
                showResults();
            }
        }, 1200);
    }

    function showResults() {
        const pct = Math.round((score / quizQuestions.length) * 100);
        let rank, rankClass;
        if (pct >= 90) { rank = "Heisenberg"; rankClass = "crystal"; }
        else if (pct >= 70) { rank = "Gus Fring"; rankClass = "high"; }
        else if (pct >= 50) { rank = "Jesse Pinkman"; rankClass = "mid"; }
        else { rank = "Badger"; rankClass = "low"; }

        quizArea.innerHTML = `
            <div class="quiz-results">
                <h3>Lab Report Complete</h3>
                <div class="result-score ${rankClass}">${score}/${quizQuestions.length}</div>
                <p class="result-pct">Purity Level: ${pct}%</p>
                <div class="purity-bar"><div class="purity-fill ${pct >= 90 ? 'crystal' : ''}" style="width:${pct}%"></div></div>
                <p class="result-rank">Your Rank: <strong>${rank}</strong></p>
                <button class="quiz-restart" onclick="document.getElementById('quiz-start').style.display='none'; startQuiz();">Cook Again</button>
            </div>
        `;
    }

    window.startQuiz = startQuiz;

    // ══════════ SCROLL ANIMATIONS ══════════
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.char-card, .season-card, .section-heading, .section-desc, .science-card').forEach(el => {
        observer.observe(el);
    });

    // ══════════ AMBIENT SMOKE ══════════
    const smokeCanvas = document.getElementById('smoke-canvas');
    if (smokeCanvas) {
        function createAmbientSmoke() {
            const p = document.createElement('div');
            p.classList.add('ambient-smoke');
            p.style.left = Math.random() * 100 + 'vw';
            p.style.animationDuration = (Math.random() * 6 + 6) + 's';
            p.style.width = p.style.height = (Math.random() * 40 + 15) + 'px';
            p.style.opacity = Math.random() * 0.12 + 0.03;
            smokeCanvas.appendChild(p);
            setTimeout(() => p.remove(), 12000);
        }
        setInterval(createAmbientSmoke, 1000);
    }

    // ══════════ ELEMENT HOVER SMOKE ══════════
    document.querySelectorAll('.active-el').forEach(el => {
        el.addEventListener('mouseenter', () => {
            for (let i = 0; i < 5; i++) {
                const s = document.createElement('div');
                s.classList.add('hover-smoke');
                s.style.left = (Math.random() * 80 + 10) + '%';
                s.style.top = (Math.random() * 40 + 50) + '%';
                s.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
                el.appendChild(s);
                setTimeout(() => s.remove(), 3000);
            }
        });
    });
});
