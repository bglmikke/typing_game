/**
 * Game Configuration
 */
const SCROLL_SPEED_BASE = 0.25; // Pixels per frame
const INITIAL_OFFSET = 400; // Start lines 400px down
const LINE_SPACING = 80;

/**
 * Romaji Conversion Table & Logic
 * Standard Hepburn and Kunrei-shiki support
 */
const ROMAJI_TABLE = {
    'あ': ['a'], 'い': ['i'], 'う': ['u'], 'え': ['e'], 'お': ['o'],
    'か': ['ka', 'ca'], 'き': ['ki'], 'く': ['ku', 'cu', 'qu'], 'け': ['ke'], 'こ': ['ko', 'co'],
    'さ': ['sa'], 'し': ['shi', 'si', 'ci'], 'す': ['su'], 'せ': ['se'], 'そ': ['so'],
    'た': ['ta'], 'ち': ['chi', 'ti'], 'つ': ['tsu', 'tu'], 'て': ['te'], 'と': ['to'],
    'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
    'は': ['ha'], 'ひ': ['hi'], 'ふ': ['fu', 'hu'], 'へ': ['he'], 'ほ': ['ho'],
    'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
    'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
    'ら': ['ra'], 'り': ['ri'], 'る': ['ru'], 'れ': ['re'], 'ろ': ['ro'],
    'わ': ['wa'], 'を': ['wo'], 'ん': ['nn', 'n', "n'"],
    'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
    'ざ': ['za'], 'じ': ['ji', 'zi'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
    'だ': ['da'], 'ぢ': ['ji', 'di'], 'づ': ['zu', 'du'], 'で': ['de'], 'ど': ['do'],
    'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
    'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
    // Small kana
    'ぁ': ['la', 'xa'], 'ぃ': ['li', 'xi'], 'ぅ': ['lu', 'xu'], 'ぇ': ['le', 'xe'], 'ぉ': ['lo', 'xo'],
    'ゃ': ['lya', 'xya'], 'ゅ': ['lyu', 'xyu'], 'ょ': ['lyo', 'xyo'],
    'っ': ['ltu', 'xtu'], // Special handling for sokuon in logic
    'ー': ['-']
};

const COMBINATION_TABLE = {
    'きゃ': ['kya'], 'きゅ': ['kyu'], 'きょ': ['kyo'],
    'しゃ': ['sha', 'sya'], 'しゅ': ['shu', 'syu'], 'しょ': ['sho', 'syo'],
    'ちゃ': ['cha', 'tya'], 'ちゅ': ['chu', 'tyu'], 'ちょ': ['cho', 'tyo'],
    'にゃ': ['nya'], 'にゅ': ['nyu'], 'にょ': ['nyo'],
    'ひゃ': ['hya'], 'ひゅ': ['hyu'], 'ひょ': ['hyo'],
    'みゃ': ['mya'], 'みゅ': ['myu'], 'みょ': ['myo'],
    'りゃ': ['rya'], 'りゅ': ['ryu'], 'りょ': ['ryo'],
    'ぎゃ': ['gya'], 'ぎゅ': ['gyu'], 'ぎょ': ['gyo'],
    'じゃ': ['ja', 'zya', 'jya'], 'じゅ': ['ju', 'zyu', 'jyu'], 'じょ': ['jo', 'zyo', 'jyo'],
    'びゃ': ['bya'], 'びゅ': ['byu'], 'びょ': ['byo'],
    'ぴゃ': ['pya'], 'ぴゅ': ['pyu'], 'ぴょ': ['pyo'],
    'ふぁ': ['fa'], 'ふぃ': ['fi'], 'ふぇ': ['fe'], 'ふぉ': ['fo'],
    'うぇ': ['we'], 'うぃ': ['wi']
};

// Japanese Folktale Data (Kana base)
const STORIES = [
    {
        title: "桃太郎 (Momotaro)",
        lines: [
            { text: "むかしむかし", reading: "むかしむかし" },
            { text: "あるところに", reading: "あるところに" },
            { text: "おじいさんと", reading: "おじいさんと" },
            { text: "おばあさんが", reading: "おばあさんが" },
            { text: "いました", reading: "いました" },
            { text: "川から流れてきた", reading: "かわからながれてきた" },
            { text: "大きな桃を", reading: "おおきなももを" },
            { text: "家に持ち帰り", reading: "いえにもちかえり" },
            { text: "割ってみると", reading: "わってみると" },
            { text: "元気な男の子が", reading: "げんきなおとこのこが" },
            { text: "生まれました", reading: "うまれました" },
            { text: "名前は桃太郎", reading: "なまえはももたろう" },
            { text: "鬼退治に出発", reading: "おにたいじにしゅっぱつ" },
            { text: "きびだんごを", reading: "きびだんごを" },
            { text: "腰につけて", reading: "こしにつけて" },
            { text: "犬と猿と", reading: "いぬとさると" },
            { text: "キジを仲間に", reading: "きじをなかまに" },
            { text: "鬼ヶ島へ", reading: "おにがしまへ" },
            { text: "みんなで協力して", reading: "みんなできょうりょくして" },
            { text: "鬼を倒しました", reading: "おにをたおしました" }
        ]
    },
    {
        title: "浦島太郎 (Urashima Taro)",
        lines: [
            { text: "浜辺で子供たちが", reading: "はまべでこどもたちが" },
            { text: "亀をいじめて", reading: "かめをいじめて" },
            { text: "いました", reading: "いました" },
            { text: "浦島太郎は", reading: "うらしまたろうは" },
            { text: "亀を助けました", reading: "かめをたすけました" },
            { text: "お礼に竜宮城へ", reading: "おれいにりゅうぐうじょうへ" },
            { text: "亀の背中に乗って", reading: "かめのせなかにのって" },
            { text: "海の底へ", reading: "うみのそこへ" },
            { text: "乙姫様による", reading: "おとひめさまによる" },
            { text: "素敵なおもてなし", reading: "すてきなおもてなし" },
            { text: "時が経つのを", reading: "ときがたつのを" },
            { text: "忘れてしまうほど", reading: "わすれてしまうほど" },
            { text: "帰る時になり", reading: "かえるときになり" },
            { text: "玉手箱を", reading: "たまてばこを" },
            { text: "もらいました", reading: "もらいました" },
            { text: "地上に戻ると", reading: "ちじょうにもどると" },
            { text: "知っている人は", reading: "しっているひとは" },
            { text: "誰もいません", reading: "だれもいません" },
            { text: "箱を開けると", reading: "はこをあけると" },
            { text: "おじいさんに", reading: "おじいさんに" }
        ]
    },
    {
        title: "かかちかち山 (Kachi-Kachi Yama)",
        lines: [
            { text: "悪いタヌキが", reading: "わるいたぬきが" },
            { text: "いたずらばかり", reading: "いたずらばかり" },
            { text: "していました", reading: "していました" },
            { text: "おばあさんが", reading: "おばあさんが" },
            { text: "ひどい目に遭い", reading: "ひどいめにあい" },
            { text: "ウサギが敵討ちを", reading: "うさぎがかたきうちを" },
            { text: "決意しました", reading: "けついしました" },
            { text: "タヌキの背負った", reading: "たぬきのせおった" },
            { text: "柴に火をつけ", reading: "しばにひをつけ" },
            { text: "かちかちという", reading: "かちかちという" },
            { text: "音がしました", reading: "おとがしました" },
            { text: "火傷の薬に", reading: "やけどのくすりに" },
            { text: "辛子を塗り", reading: "からしをぬり" },
            { text: "最後に泥舟に", reading: "さいごにどろぶねに" },
            { text: "乗せました", reading: "のせました" },
            { text: "船は沈んで", reading: "ふねはしずんで" },
            { text: "タヌキは反省", reading: "たぬきははんせい" },
            { text: "しました", reading: "しました" }
        ]
    }
];

/**
 * Game State
 */
let gameState = {
    isPlaying: false,
    startTime: 0,
    typedCharsCount: 0,
    currentStory: null,
    lines: [],
    currentLineIndex: 0,
    animationFrameId: null,
    speed: SCROLL_SPEED_BASE,
    speedFactor: 1.0
};

// DOM Elements
const gameArea = document.getElementById('game-area');
const textContainer = document.getElementById('text-container');
const timeDisplay = document.getElementById('time-display');
const cpmDisplay = document.getElementById('cpm-display');
const progressDisplay = document.getElementById('progress-display');
const startOverlay = document.getElementById('start-overlay');
const gameOverOverlay = document.getElementById('game-over-overlay');
const successOverlay = document.getElementById('success-overlay');
const startBtn = document.getElementById('start-btn');
const retryFailBtn = document.getElementById('retry-fail-btn');
const retrySuccessBtn = document.getElementById('retry-success-btn');
const failReason = document.getElementById('fail-reason');
const finalScore = document.getElementById('final-score');
const successTime = document.getElementById('success-time');
const successCpm = document.getElementById('success-cpm');

/**
 * Logic to parse kana string into typed-token objects
 */
function parseKanaToTokens(kanaString) {
    const tokens = [];
    let i = 0;
    while (i < kanaString.length) {
        let char = kanaString[i];
        let nextChar = kanaString[i + 1] || '';
        let combination = char + nextChar;

        let romajiOptions = null;
        let consumed = 1;

        // Check combination first (e.g. きゃ)
        if (COMBINATION_TABLE[combination]) {
            romajiOptions = [...COMBINATION_TABLE[combination]];
            consumed = 2;
        } else if (char === 'っ') {
            // Sokuon handling
            // Look ahead for next consonant
            romajiOptions = ['xtu', 'ltu']; // default isolated
            // If there is a next char that produces a consonant?
            /* 
               Sokuon logic is tricky in pre-parsing because it depends on the next char's romaji.
               For visualization, we default to doubling the next consonant. 
               We will handle the actual validation logic dynamically.
               Here we just store the 'っ' token.
            */
            consumed = 1;
        } else if (ROMAJI_TABLE[char]) {
            romajiOptions = [...ROMAJI_TABLE[char]];
            consumed = 1;
        } else {
            // Fallback for symbols or unknown
            romajiOptions = [char];
            consumed = 1;
        }

        tokens.push({
            char: combination.length === 2 && consumed === 2 ? combination : char,
            options: romajiOptions,
            isSokuon: char === 'っ' && consumed === 1,
            input: '', // User's input so far for this token
            completed: false,
            displayRomaji: romajiOptions ? romajiOptions[0] : char // Default display
        });

        i += consumed;
    }

    // Post-process for Sokuon to fix default display
    for (let j = 0; j < tokens.length - 1; j++) {
        if (tokens[j].isSokuon && !tokens[j + 1].isSokuon) {
            // Get first letter of next char's first option
            const nextConsonant = tokens[j + 1].displayRomaji[0];
            if (/[a-z]/.test(nextConsonant)) {
                tokens[j].displayRomaji = nextConsonant;
                tokens[j].options.push(nextConsonant); // Allow typing the consonant
            }
        }
    }

    return tokens;
}

/**
 * Initialization
 */
function init() {
    startBtn.addEventListener('click', startGame);
    retryFailBtn.addEventListener('click', resetGame);
    retrySuccessBtn.addEventListener('click', resetGame);

    // Key listener for typing and game control
    window.addEventListener('keydown', (e) => {
        // Space key to start/retry
        if (e.code === 'Space') {
            if (startOverlay.classList.contains('active')) {
                startGame();
                e.preventDefault();
                return;
            }
            if (gameOverOverlay.classList.contains('active') || successOverlay.classList.contains('active')) {
                resetGame();
                e.preventDefault();
                return;
            }
        }

        handleKeyInput(e);
    });
}

function resetGame() {
    gameOverOverlay.classList.remove('active');
    successOverlay.classList.remove('active');
    startOverlay.classList.add('active');
    textContainer.innerHTML = '';
    gameState.isPlaying = false;
}

function startGame() {
    startOverlay.classList.remove('active');
    textContainer.innerHTML = '';

    const randomIndex = Math.floor(Math.random() * STORIES.length);
    const storyData = STORIES[randomIndex];

    gameState = {
        isPlaying: true,
        startTime: Date.now(),
        typedCharsCount: 0,
        currentStory: storyData,
        lines: [],
        currentLineIndex: 0,
        animationFrameId: null,
        speed: SCROLL_SPEED_BASE,
        speedFactor: 1.0,
        totalScrollOffset: 0
    };

    let currentY = INITIAL_OFFSET;

    storyData.lines.forEach((lineData, index) => {
        const tokens = parseKanaToTokens(lineData.reading);
        const el = createLineElement(lineData.text, tokens, index);
        textContainer.appendChild(el);

        gameState.lines.push({
            id: index,
            element: el,
            text: lineData.text,
            tokens: tokens, // Array of token objects
            currentTokenIndex: 0,
            completed: false,
            y: currentY,
            height: 0
        });

        currentY += LINE_SPACING;
    });

    // Calc heights
    gameState.lines.forEach(line => {
        line.height = line.element.offsetHeight;
    });

    loop();
    updateStats();

    // Highlight first char
    updateTokenDisplay(gameState.lines[0]);
}

function createLineElement(text, tokens, index) {
    const div = document.createElement('div');
    div.className = 'typing-line';
    div.style.top = `${INITIAL_OFFSET + (index * LINE_SPACING)}px`;

    // Generate HTML for romaji
    // We wrap each token in a span? No, we wrap chars. 
    // Actually, to update display dynamically, best to wrap each token's romaji in a span with an ID or accessible ref.
    // But since we redraw quite a bit, let's just make spans for each token.

    const romajiHtml = tokens.map((token, i) => {
        return `<span class="token token-${i}">${token.displayRomaji}</span>`;
    }).join('');

    div.innerHTML = `
        <div class="jp-text" style="font-size: 1.2rem; margin-bottom: 0.2rem; color: #fff;">${text}</div>
        <div class="romaji-text">${romajiHtml}</div>
    `;

    return div;
}

function updateTokenDisplay(lineObj) {
    // Re-render the tokens logic
    const container = lineObj.element.querySelector('.romaji-text');

    let html = '';
    lineObj.tokens.forEach((token, i) => {
        let content = token.displayRomaji;
        let className = 'token';

        if (i < lineObj.currentTokenIndex) {
            className += ' correct';
        } else if (i === lineObj.currentTokenIndex) {
            className += ' current';
            // Partially typed?
            if (token.input.length > 0) {
                // Highlight typed part
                content = `<span class="typed">${token.input}</span>${token.displayRomaji.substring(token.input.length)}`;
            }
        }

        html += `<span class="${className}">${content}</span>`;
    });

    container.innerHTML = html;
}

function handleKeyInput(e) {
    if (!gameState.isPlaying) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key.length !== 1) return;

    const key = e.key.toLowerCase();
    const currentLine = gameState.lines[gameState.currentLineIndex];
    if (!currentLine) return;

    const currentToken = currentLine.tokens[currentLine.currentTokenIndex];

    // Prediction Logic
    // Token has .options = ['shi', 'si', 'ci']
    // User typed 's'. input becomes 's'.
    // valid options that start with 's': ['shi', 'si']
    // If valid options is empty -> Incorrect
    // If valid options not empty -> update input
    // If input matches one option completely -> 
    //    Wait? No, usually eager match if no longer options exist.
    //    BUT: 'n' match for 'nn'. If 'n' is matched, but 'nn' is also possible?
    //    We wait for next char usually. 
    //    Simple approach: greedy match if exact match found and it's not a prefix of another valid option, OR if next char invalidates the longer option.
    //    Since we process one key at a time:

    const nextInput = currentToken.input + key;

    // 1. Filter options that start with nextInput
    const possibleOptions = currentToken.options.filter(opt => opt.startsWith(nextInput));

    if (possibleOptions.length > 0) {
        // Valid key
        currentToken.input = nextInput;
        gameState.typedCharsCount++;

        // Check for completion
        // If we have an exact match in possibleOptions
        const exactMatch = possibleOptions.find(opt => opt === nextInput);

        if (exactMatch) {
            // Is this a prefix of another valid option? 
            // e.g. 'n' is prefix of 'nn'.
            // If inputs is 'n', options are ['n', 'nn'].
            // We shouldn't complete 'n' yet unless... actually 'n' (ん) context is hard.
            // Let's assume if exact match is found, we take it UNLESS it is 'n' and 'nn' is available?
            // For simplicity in this game: if exact match found, we prioritize the longest one? No blocks typing.
            // Standard typing game logic:
            // If 'n', wait until next key decides. But here we treat per token.
            // If I type 'n', it stays 'n'. If I type 'n' again -> 'nn'.
            // If I type 'n' then 'a' (na) -> 'n' was wrong token? No, 'na' is handled by 'な' token.
            // Wait, 'ん' handling:
            // If token is 'ん', options are ['nn', 'n', "n'"].
            // User types 'n'. Matches 'n'. Also prefix of 'nn'.
            // If next key is 'n', input becomes 'nn' -> matches 'nn'. Complete.
            // If next key is 'a'? 'na' is not valid for 'ん'. 
            // Actually 'ん' requires 'nn' usually unless followed by specific consonants.
            // Let's simplistic allow 'n' completion if 'n' is in list?
            // If we autocomplete 'n' immediately, user can't type 'nn'.
            // So if `nextInput` is a prefix of another option, don't complete yet.

            const isPrefix = possibleOptions.some(opt => opt !== nextInput && opt.startsWith(nextInput));

            if (!isPrefix) {
                // Complete!
                // Update display to match what was typed (if user typed 'si', show 'si')
                currentToken.displayRomaji = nextInput;
                tokenComplete(currentLine);
            } else {
                // It is a prefix (like 'n' for 'nn').
                // But we must allow 'n' to be completed if the user types the *next* token's start char?
                // Inter-token dependency is hard.
                // Let's just require 'nn' for 'ん' to be safe, or 'n\'' (n + apostrophe? No space?).
                // Or simplified: if user types 'n', wait. If they type 'n' again, done.
                // What if they type 'k'? 'nk' -> 'n' complete.
                // We need to look ahead to next token?
                // This logic is getting complex. 
                // Let's stick to: "Complete if exact match AND (not prefix OR special 'n' logic)"
                // Special 'n' logic: If Input is 'n' and next char (from event) doesn't match 'n' extension? 
                // But we are in handleKeyInput processing THIS key.

                // For now: require full match of longest option? No.
                // Let's Auto-complete 'n' if the user types a key that is valid for the NEXT token?
                // That requires handling current key for NEXT token.

                // "Manually" handling 'n'
                if (currentToken.char === 'ん' && nextInput === 'n') {
                    // don't complete yet
                }
            }
        }

        // Update Display
        // If we found a valid path that changes the display (e.g. input 'c' for 'shi' -> 'ci' path?), 
        // we should update displayRomaji to reflect the potential future.
        // e.g. if 'si' is an option and matches input 's', and 'shi' is option.
        // keep 'shi' displayed until 'si' is confirmed?
        // Or if user types 't', for 'chi' (ti), update display to 'ti'?
        const bestMatch = possibleOptions[0]; // Just take first guess
        // Don't change displayRomaji yet unless input deviates from current display
        if (!currentToken.displayRomaji.startsWith(nextInput)) {
            currentToken.displayRomaji = bestMatch;
        }

        updateTokenDisplay(currentLine);

    } else {
        // Invalid key for current token
        // BUT: Special Case for 'ん' (n).
        // If current input is 'n', and 'n' is a valid option (complete), 
        // and this NEW key is NOT 'n', we might accept 'n' as complete,
        // AND apply this new key to the NEXT token.

        if (currentToken.input === 'n' && currentToken.options.includes('n')) {
            // Accept 'n' as complete
            currentToken.displayRomaji = 'n';
            tokenComplete(currentLine);

            // Now re-process this key for the NEW current token
            // Be careful of recursion depth/state
            const nextToken = currentLine.tokens[currentLine.currentTokenIndex];
            if (nextToken) {
                // Recursively call? Or just jump logic.
                // let's retry logic with new state
                handleKeyInput(e);
                return;
            }
        }

        // If still invalid
        // Error visual
        const container = currentLine.element.querySelector('.romaji-text .current');
        if (container) {
            container.classList.add('incorrect');
            setTimeout(() => container.classList.remove('incorrect'), 200);
        }
    }
}

function tokenComplete(lineObj) {
    lineObj.currentTokenIndex++;
    if (lineObj.currentTokenIndex >= lineObj.tokens.length) {
        // Line Complete
        lineObj.completed = true;
        lineObj.element.style.opacity = '0.3';
        gameState.currentLineIndex++;

        if (gameState.currentLineIndex >= gameState.lines.length) {
            gameWin();
        } else {
            // Highlight next line
            updateTokenDisplay(gameState.lines[gameState.currentLineIndex]);
        }
    }
    updateTokenDisplay(lineObj);
}

// ... Main Loop (same as before) ...
function loop() {
    if (!gameState.isPlaying) return;

    // Movement
    gameState.lines.forEach(line => {
        line.y -= gameState.speed;
        line.element.style.top = `${line.y}px`;
    });

    // Check Game Over
    const currentLine = gameState.lines[gameState.currentLineIndex];
    if (currentLine) {
        if (currentLine.y < -30) {
            gameOver("文章が流れてしまいました。");
            return;
        }
    }

    updateStats();
    gameState.speed += 0.0002;
    gameState.animationFrameId = requestAnimationFrame(loop);
}

// Stats & Overlays (Same as before)
function updateStats() {
    const now = Date.now();
    const elapsedSeconds = (now - gameState.startTime) / 1000;
    const cpm = elapsedSeconds > 0 ? Math.round((gameState.typedCharsCount / elapsedSeconds) * 60) : 0;
    timeDisplay.textContent = elapsedSeconds.toFixed(2);
    cpmDisplay.textContent = cpm;
    const progress = Math.round((gameState.currentLineIndex / gameState.lines.length) * 100);
    progressDisplay.textContent = `${progress}%`;
}

function gameOver(reason) {
    gameState.isPlaying = false;
    cancelAnimationFrame(gameState.animationFrameId);
    failReason.textContent = reason;
    finalScore.textContent = `${gameState.typedCharsCount} chars`;
    gameOverOverlay.classList.add('active');
}

function gameWin() {
    gameState.isPlaying = false;
    cancelAnimationFrame(gameState.animationFrameId);
    const now = Date.now();
    const elapsedSeconds = (now - gameState.startTime) / 1000;
    const cpm = Math.round((gameState.typedCharsCount / elapsedSeconds) * 60);
    successTime.textContent = `${elapsedSeconds.toFixed(2)}s`;
    successCpm.textContent = cpm;
    successOverlay.classList.add('active');
}

init();
