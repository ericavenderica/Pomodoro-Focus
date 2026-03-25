document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements - Screens ---
    const welcomeScreen = document.getElementById('welcome-screen');
    const settingsScreen = document.getElementById('settings-screen');
    const timerScreen = document.getElementById('timer-screen');

    // --- DOM Elements - Navigation ---
    const btnStart = document.getElementById('btn-start');
    const btnCloseSettings = document.getElementById('btn-close-settings');
    const btnBackSettings = document.getElementById('btn-back-settings');
    const btnCloseTimer = document.getElementById('btn-close-timer');
    const btnBackTimer = document.getElementById('btn-back-timer');
    const optionBtns = document.querySelectorAll('.btn-option');

    // --- DOM Elements - Timer ---
    const modeIcon = document.getElementById('mode-icon');
    const modeText = document.getElementById('mode-text');
    const sessionText = document.getElementById('session-text');
    const mainIllustration = document.getElementById('main-illustration');
    const timeDisplay = document.getElementById('time-display');
    const progressFill = document.getElementById('progress-fill');
    const btnPlayPause = document.getElementById('btn-play-pause');
    const btnSkip = document.getElementById('btn-skip');
    const btnSound = document.getElementById('btn-sound');

    // --- State Variables ---
    let workDuration = 25 * 60;
    let breakDuration = 5 * 60;
    let totalTime = workDuration;
    let timeLeft = workDuration;
    let timerInterval = null;
    let isRunning = false;
    let isWorkMode = true;
    let currentSession = 1;
    const totalSessions = 4;
    let soundEnabled = true;
    
    const cookieStates = ['🍪', '🍘', '🥯', '🥠', '✨']; 
    const workIcon = '💻';

    // --- Navigation Logic ---
    function showScreen(screen) {
        // Hide all
        welcomeScreen.classList.remove('active');
        welcomeScreen.classList.add('hidden');
        settingsScreen.classList.remove('active');
        settingsScreen.classList.add('hidden');
        timerScreen.classList.remove('active');
        timerScreen.classList.add('hidden');

        // Show target
        screen.classList.remove('hidden');
        screen.classList.add('active');
    }

    // Go to Settings
    btnStart.addEventListener('click', () => showScreen(settingsScreen));
    
    // Go to Welcome
    btnCloseSettings.addEventListener('click', () => showScreen(welcomeScreen));
    btnBackSettings.addEventListener('click', () => showScreen(welcomeScreen));
    btnCloseTimer.addEventListener('click', () => {
        resetTimer();
        showScreen(welcomeScreen);
    });
    
    // Go to Settings from Timer
    btnBackTimer.addEventListener('click', () => {
        resetTimer();
        showScreen(settingsScreen);
    });

    // Select Time and Go to Timer
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const workMins = parseInt(btn.getAttribute('data-work'));
            const breakMins = parseInt(btn.getAttribute('data-break'));
            
            workDuration = workMins * 60;
            breakDuration = breakMins * 60;
            
            resetTimer();
            showScreen(timerScreen);
        });
    });

    // --- Timer Logic ---
    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const progress = (totalTime - timeLeft) / totalTime;
        progressFill.style.width = `${progress * 100}%`;
        
        if (!isWorkMode) {
            const stateIndex = Math.min(
                Math.floor(progress * cookieStates.length), 
                cookieStates.length - 1
            );
            mainIllustration.textContent = cookieStates[stateIndex];
        }
    }

    function toggleTimer() {
        if (isRunning) {
            clearInterval(timerInterval);
            btnPlayPause.innerHTML = '<span class="icon">▶</span> Play';
            isRunning = false;
            mainIllustration.classList.remove('spin-animation');
        } else {
            timerInterval = setInterval(() => {
                timeLeft--;
                updateDisplay();
                
                if (timeLeft <= 0) {
                    handleSessionEnd();
                }
            }, 1000);
            btnPlayPause.innerHTML = '<span class="icon">⏸</span> Pause';
            isRunning = true;
            if (!isWorkMode) {
                 mainIllustration.classList.add('spin-animation');
            }
        }
    }

    function handleSessionEnd() {
        clearInterval(timerInterval);
        isRunning = false;
        btnPlayPause.innerHTML = '<span class="icon">▶</span> Play';
        mainIllustration.classList.remove('spin-animation');
        
        if (soundEnabled) {
            if (isWorkMode) {
                playWorkEndSound(); 
            } else {
                playBreakEndSound(); 
            }
        }

        if (isWorkMode) {
            isWorkMode = false;
            timeLeft = breakDuration;
            totalTime = breakDuration;
            modeIcon.textContent = '🍪';
            modeText.textContent = 'Break Time';
            mainIllustration.textContent = cookieStates[0]; 
        } else {
            isWorkMode = true;
            currentSession++;
            
            if (currentSession > totalSessions) {
                resetTimer();
                showScreen(welcomeScreen);
                return;
            }
            
            timeLeft = workDuration;
            totalTime = workDuration;
            modeIcon.textContent = workIcon;
            modeText.textContent = 'Work Time';
            mainIllustration.textContent = workIcon;
            sessionText.textContent = `Session ${currentSession} of ${totalSessions}`;
        }
        
        updateDisplay();
    }

    function skipSession() {
        handleSessionEnd();
    }

    function resetTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        isWorkMode = true;
        currentSession = 1;
        timeLeft = workDuration;
        totalTime = workDuration;
        
        btnPlayPause.innerHTML = '<span class="icon">▶</span> Play';
        mainIllustration.classList.remove('spin-animation');
        modeIcon.textContent = workIcon;
        modeText.textContent = 'Work Time';
        mainIllustration.textContent = workIcon;
        sessionText.textContent = `Session ${currentSession} of ${totalSessions}`;
        
        updateDisplay();
    }

    function toggleSound() {
        soundEnabled = !soundEnabled;
        btnSound.innerHTML = soundEnabled ? '🔊' : '🔇';
    }

    // --- Sound Logic ---
    function playWorkEndSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const playNote = (freq, startTime, duration) => {
                const oscillator = audioCtx.createOscillator();
                const gainNode = audioCtx.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                oscillator.type = 'sine';
                oscillator.frequency.value = freq;
                gainNode.gain.setValueAtTime(0, startTime);
                gainNode.gain.linearRampToValueAtTime(0.1, startTime + 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.00001, startTime + duration);
                oscillator.start(startTime);
                oscillator.stop(startTime + duration);
            };
            const now = audioCtx.currentTime;
            playNote(523.25, now, 0.3);        
            playNote(659.25, now + 0.15, 0.4); 
            playNote(783.99, now + 0.3, 0.6);  
        } catch (e) {
            console.error(e);
        }
    }

    function playBreakEndSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const playNote = (freq, startTime, duration) => {
                const oscillator = audioCtx.createOscillator();
                const gainNode = audioCtx.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                oscillator.type = 'square'; 
                oscillator.frequency.value = freq;
                gainNode.gain.setValueAtTime(0, startTime);
                gainNode.gain.linearRampToValueAtTime(0.05, startTime + 0.02);
                gainNode.gain.exponentialRampToValueAtTime(0.00001, startTime + duration);
                oscillator.start(startTime);
                oscillator.stop(startTime + duration);
            };
            const now = audioCtx.currentTime;
            playNote(880.00, now, 0.2);        
            playNote(880.00, now + 0.25, 0.2); 
        } catch (e) {
            console.error(e);
        }
    }

    // --- Initialization ---
    btnPlayPause.addEventListener('click', toggleTimer);
    btnSkip.addEventListener('click', skipSession);
    btnSound.addEventListener('click', toggleSound);
    updateDisplay();
});