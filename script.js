const dataBank = {
    'General': [
        { word: "Ephemeral", type: "Adjective", def: "Lasting for a very short time.", ex: "Summer sunsets are beautiful but ephemeral.", opt: ["Ancient", "Temporary", "Forever", "Loud"], ans: 1 },
        { word: "Eloquent", type: "Adjective", def: "Persuasive and fluent in speaking or writing.", ex: "She delivered an eloquent defense of her views.", opt: ["Noisy", "Confused", "Fluent", "Slow"], ans: 2 },
        { word: "Resilient", type: "Adjective", def: "Able to withstand or recover quickly from difficulties.", ex: "The economy is proving surprisingly resilient.", opt: ["Weak", "Strong", "Fragile", "Slow"], ans: 1 },
        { word: "Pragmatic", type: "Adjective", def: "Dealing with things in a realistic and practical way.", ex: "We need a pragmatic solution to this problem.", opt: ["Idealistic", "Practical", "Angry", "Dreamy"], ans: 1 }
    ],
    'Grammar': [
        { word: "Gerund", type: "Noun", def: "A form that is derived from a verb but functions as a noun (ending in -ing).", ex: "Running is fun.", opt: ["Verb tense", "Noun-like verb", "Adjective", "Place"], ans: 1 },
        { word: "Conjunction", type: "Part of Speech", def: "A word used to connect clauses or sentences.", ex: "I like tea and coffee.", opt: ["Action word", "Connector", "Person", "Thing"], ans: 1 }
    ],
    'Business': [
        { word: "Leverage", type: "Verb", def: "Use something to maximum advantage.", ex: "We can leverage our existing client base.", opt: ["Give up", "Use well", "Throw away", "Lift"], ans: 1 },
        { word: "Incentive", type: "Noun", def: "A thing that motivates or encourages someone to do something.", ex: "Tax incentives for small businesses.", opt: ["Penalty", "Punishment", "Motivation", "Work"], ans: 2 }
    ],
    'Tech': [
        { word: "Algorithm", type: "Noun", def: "A set of rules to be followed in calculations or code.", ex: "The YouTube algorithm is complex.", opt: ["Music", "Logical rule", "Hardware", "Image"], ans: 1 },
        { word: "Interface", type: "Noun", def: "A point where two systems or subjects meet and interact.", ex: "The app has a clean interface.", opt: ["Design", "Connection", "Screen", "Middle"], ans: 1 }
    ],
    'Idioms': [
        { word: "Bite the bullet", type: "Phrase", def: "Decide to do something difficult that you have been delaying.", ex: "I finally bit the bullet and called him.", opt: ["Eat metal", "Face difficulty", "Hide", "Run away"], ans: 1 }
    ],
    'Slang': [
        { word: "Bet", type: "Slang", def: "Used to express agreement or 'okay'.", ex: "'Want to go?' 'Bet.'", opt: ["Agreement", "Gambling", "No", "Maybe"], ans: 0 }
    ]
};

let currentCat = 'General';
let userXP = 420;
let quizStep = 0;
let correctCount = 0;
let quizMode = 1;
let activePool = [];
let processing = false;

function initApp() {
    loadCategory('General');
    const xp = document.getElementById('xp-val');
    if (xp) xp.textContent = userXP;
    // Set initial PDF
    switchPDF(1);
    // Start Background Animation
    initPlexus();
}

function loadCategory(cat, e) {
    if (e) e.preventDefault();
    currentCat = cat;

    // Toggle panels
    const study = document.getElementById('main-study-panel');
    const lib = document.getElementById('library-panel');
    if (study) study.classList.remove('hidden');
    if (lib) lib.classList.add('hidden');

    // Update Nav
    document.querySelectorAll('.cat-item, .top-nav a').forEach(el => {
        el.classList.remove('active');
        if (el.textContent.trim().includes(cat) || el.getAttribute('data-cat') === cat) el.classList.add('active');
    });

    renderCards();
}

function showLibrary(e) {
    if (e) e.preventDefault();
    document.getElementById('main-study-panel').classList.add('hidden');
    document.getElementById('library-panel').classList.remove('hidden');
    document.querySelectorAll('.cat-item, .top-nav a').forEach(el => {
        el.classList.remove('active');
        const text = el.textContent.trim();
        if (text === 'Library') el.classList.add('active');
    });
}

function renderCards() {
    const list = document.getElementById('word-list');
    if (!list) return;
    list.innerHTML = '';

    const words = dataBank[currentCat] || [];
    words.forEach((w, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="word-header">
                <span class="type-tag">${w.type}</span>
                <button class="btn-icon" onclick="speak('${w.word}')"><i class="fas fa-volume-up"></i></button>
            </div>
            <h3 class="word-val">${w.word}</h3>
            <p class="word-def">${w.def}</p>
            <div class="word-actions">
                <span style="color: var(--accent); font-weight: 700; font-size: 0.8rem;">+10 XP</span>
                <button class="btn-learn" onclick="startSingleQuiz(${idx})">Practise</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function switchPDF(num) {
    const frame = document.getElementById('pdf-frame');
    const tag = document.getElementById('pdf-type-tag');
    const link = document.getElementById('pdf-download-link');
    const source = document.getElementById('pdf-source');

    // UI feedback for buttons
    const btn1 = document.getElementById('lib-btn-1');
    const btn2 = document.getElementById('lib-btn-2');
    const btn3 = document.getElementById('lib-btn-3');

    if (btn1 && btn2 && btn3) {
        btn1.classList.toggle('active', num === 1);
        btn2.classList.toggle('active', num === 2);
        btn3.classList.toggle('active', num === 3);
    }

    let url = "";
    if (num === 1) {
        url = "https://www.emgywomenscollege.ac.in/templateEditor/kcfinder/upload/files/-Free-English-Grammar.pdf";
        tag.textContent = "Official PDF 1";
        source.textContent = "Source: Free English Grammar Guide (ESL)";
    } else if (num === 2) {
        url = "https://wpassets.adda247.com/wp-content/uploads/multisite/sites/2/2022/12/17232359/English.pdf";
        tag.textContent = "Official PDF 2";
        source.textContent = "Source: Adda247 English Grammar Resource";
    } else {
        url = "https://www.cur.ac.rw/mis/main/library/documents/book_file/digital-65ae24fecf49b7.61315711.pdf";
        tag.textContent = "Grammar Rules PDF";
        source.textContent = "Source: CUR Digital Library - Grammar Rules";
    }

    if (frame) frame.src = `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
    if (link) link.href = url;
}

function showRules(e) {
    if (e) e.preventDefault();
    showLibrary();
    document.querySelectorAll('.top-nav a').forEach(el => {
        el.classList.remove('active');
        if (el.textContent.trim() === 'Rules') el.classList.add('active');
    });
    switchPDF(3);
}

function speak(text) {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
}

function startCategoryQuiz(mode = 1) {
    quizMode = mode;
    activePool = [...dataBank[currentCat]];
    openQuiz();
}

function startSingleQuiz(idx) {
    quizMode = 1;
    activePool = [dataBank[currentCat][idx]];
    openQuiz();
}

function openQuiz() {
    quizStep = 0;
    correctCount = 0;
    processing = false;
    document.getElementById('quiz-overlay').classList.remove('hidden');
    document.getElementById('quiz-q-area').classList.remove('hidden');
    document.getElementById('quiz-result-area').classList.add('hidden');
    showQuestion();
}

function showQuestion() {
    const q = activePool[quizStep];
    const fill = document.getElementById('quiz-fill');
    if (fill) fill.style.width = `${((quizStep + 1) / activePool.length) * 100}%`;

    document.getElementById('quiz-title').textContent = quizMode === 1 ? `Meaning of "${q.word}"?` : `Spell: "${q.def}"`;
    const opts = document.getElementById('quiz-options');
    opts.innerHTML = '';

    if (quizMode === 1) {
        q.opt.forEach((o, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = o;
            btn.onclick = () => solveMCQ(i, btn);
            opts.appendChild(btn);
        });
    } else {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Type here...';
        input.style.cssText = 'width: 100%; padding: 1.2rem; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); border-radius: 12px; color: white; outline: none; margin-bottom: 1rem;';

        const sub = document.createElement('button');
        sub.className = 'btn-learn';
        sub.textContent = 'Check';
        sub.style.width = '100%';

        const feedback = document.createElement('div');
        feedback.style.marginTop = '1rem';

        sub.onclick = () => solveWrite(input, feedback);
        input.onkeypress = (ev) => { if (ev.key === 'Enter') solveWrite(input, feedback); };

        opts.appendChild(input);
        opts.appendChild(sub);
        opts.appendChild(feedback);
        input.focus();
    }
    processing = false;
}

function solveMCQ(idx, btn) {
    if (processing) return;
    processing = true;
    const q = activePool[quizStep];
    if (idx === q.ans) {
        btn.classList.add('correct');
        scorePoint(10);
    } else {
        btn.classList.add('wrong');
        document.querySelectorAll('.option-btn')[q.ans].classList.add('correct');
    }
    setTimeout(next, 1500);
}

function solveWrite(inp, feed) {
    if (processing) return;
    const q = activePool[quizStep];
    const val = inp.value.trim().toLowerCase();
    processing = true;

    if (val === q.word.toLowerCase()) {
        inp.style.borderColor = 'var(--success)';
        feed.innerHTML = '<p style="color:var(--success)">Correct! +20 XP</p>';
        scorePoint(20);
    } else {
        inp.style.borderColor = 'var(--error)';
        feed.innerHTML = `<p style="color:var(--error)">Wrong. It is "${q.word}"</p>`;
    }
    setTimeout(next, 2000);
}

function scorePoint(pts) {
    correctCount++;
    userXP += pts;
    const val = document.getElementById('xp-val');
    if (val) val.textContent = userXP;
}

function next() {
    if (quizStep < activePool.length - 1) {
        quizStep++;
        showQuestion();
    } else {
        document.getElementById('quiz-q-area').classList.add('hidden');
        document.getElementById('quiz-result-area').classList.remove('hidden');
        document.getElementById('quiz-result-area').querySelector('p').textContent = `Session Over! Score: ${correctCount}/${activePool.length}`;
    }
}

function closeQuiz() { document.getElementById('quiz-overlay').classList.add('hidden'); }
function toggleJoinModal(s) { document.getElementById('join-modal').classList.toggle('hidden', !s); }
function toggleAuthorModal(s) { document.getElementById('author-modal').classList.toggle('hidden', !s); }

function scrollToDeveloper(e) {
    if (e) e.preventDefault();
    const el = document.getElementById('developer-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });

    // Update Nav active state
    document.querySelectorAll('.cat-item, .top-nav a').forEach(el => {
        el.classList.remove('active');
        if (el.textContent.trim() === 'About' || el.textContent.trim() === 'About Developer') el.classList.add('active');
    });
}

// Live Chat Logic
function toggleChat() {
    const chat = document.getElementById('live-chat');
    chat.classList.toggle('hidden');
    if (!chat.classList.contains('hidden')) {
        document.getElementById('chat-trigger').querySelector('.notification-dot').style.display = 'none';
        document.getElementById('chat-input').focus();
    }
}

function handleChatKey(e) {
    if (e.key === 'Enter') sendChatMessage();
}

function sendChatMessage() {
    const inp = document.getElementById('chat-input');
    const msgs = document.getElementById('chat-msgs');
    const val = inp.value.trim();
    if (!val) return;

    // Add User Msg
    const userDiv = document.createElement('div');
    userDiv.className = 'msg user';
    userDiv.textContent = val;
    msgs.appendChild(userDiv);
    inp.value = '';
    msgs.scrollTop = msgs.scrollHeight;

    // Simulate AI Response
    setTimeout(() => {
        const aiDiv = document.createElement('div');
        aiDiv.className = 'msg ai';
        aiDiv.textContent = getAIResponse(val);
        msgs.appendChild(aiDiv);
        msgs.scrollTop = msgs.scrollHeight;
    }, 1000);
}

function getAIResponse(input) {
    const msg = input.toLowerCase();
    if (msg.includes('hello') || msg.includes('hi')) return "Hi LOGANATHAN! I'm your learning assistant. Ready for some grammar?";
    if (msg.includes('xp') || msg.includes('score')) return `Your current score is ${userXP} XP! Keep going to reach the Elite level!`;
    if (msg.includes('help')) return "I can help with vocabulary, grammar rules, or navigating the platform. What do you need?";
    return "That's interesting! Keep practicing and you'll master English in no time. 🚀";
}

// Plexus Background Animation
function initPlexus() {
    const canvas = document.getElementById('plexus-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = '#22d3ee';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = [];
        for (let i = 0; i < 80; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Interactivity with Mouse
            if (mouse.x && mouse.y) {
                const mdx = particles[i].x - mouse.x;
                const mdy = particles[i].y - mouse.y;
                const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
                if (mDist < 200) {
                    ctx.strokeStyle = `rgba(34, 211, 238, ${1 - mDist / 200})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }

            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.strokeStyle = `rgba(34, 211, 238, ${1 - distance / 150})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    init();
    animate();
}

// Start
window.addEventListener('DOMContentLoaded', initApp);
