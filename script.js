/* ==========================================================================
   HAPPY BIRTHDAY ANJALI - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- STATE VARIABLES ---
    const TARGET_PASSCODE = '4485';
    let currentInputPin = '';
    let isUnlocked = false;

    // --- DOM ELEMENTS ---
    const lockScreen = document.getElementById('lock-screen');
    const birthdayScreen = document.getElementById('birthday-screen');
    const surpriseModal = document.getElementById('surprise-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const passcodeDots = document.querySelectorAll('.dot-cell');
    const passcodeBoxContainer = document.getElementById('passcode-dots');
    const keyButtons = document.querySelectorAll('.key-btn');
    const bgMusic = document.getElementById('bg-music');
    const musicToggleBtn = document.getElementById('music-toggle-btn');

    // --- 1. GENERATE 10 FLOATING SILVER CRYSTAL BALLOONS ---
    const balloonContainer = document.getElementById('silver-balloons-container');
    function createSilverBalloons() {
        balloonContainer.innerHTML = '';
        for (let i = 0; i < 10; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('silver-balloon');
            balloon.style.left = `${Math.random() * 85 + 5}%`;
            balloon.style.animationDelay = `${Math.random() * 8}s`;
            balloon.style.animationDuration = `${10 + Math.random() * 6}s`;
            balloon.style.transform = `scale(${0.7 + Math.random() * 0.5})`;
            balloonContainer.appendChild(balloon);
        }
    }
    createSilverBalloons();

    // --- 2. KEYPAD TAP & BLUE LIGHT RING ANIMATION ---
    keyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (isUnlocked) return;

            const keyValue = button.getAttribute('data-key');

            // Trigger Blue Light Ring Animation on tap
            button.classList.remove('blue-blink');
            void button.offsetWidth; // Force CSS reflow
            button.classList.add('blue-blink');

            // Play Subtle Audio Click Feedback if possible
            playClickSound();

            if (keyValue >= '0' && keyValue <= '9') {
                if (currentInputPin.length < 4) {
                    currentInputPin += keyValue;
                    updatePasscodeDotsDisplay();

                    // Check if 4 digits entered
                    if (currentInputPin.length === 4) {
                        setTimeout(verifyPasscode, 250);
                    }
                }
            } else if (keyValue === '*') {
                // Clear pin
                currentInputPin = '';
                updatePasscodeDotsDisplay();
            } else if (keyValue === '#') {
                // Backspace
                currentInputPin = currentInputPin.slice(0, -1);
                updatePasscodeDotsDisplay();
            }
        });
    });

    function updatePasscodeDotsDisplay() {
        passcodeDots.forEach((dot, index) => {
            if (index < currentInputPin.length) {
                dot.classList.add('filled');
            } else {
                dot.classList.remove('filled');
            }
        });
    }

    // --- 3. PASSCODE VERIFICATION (4485) & VIBRATION ON ERROR ---
    function verifyPasscode() {
        if (currentInputPin === TARGET_PASSCODE) {
            // SUCCESS: Unlock Page 2
            isUnlocked = true;
            
            // Audio Play attempt
            tryPlayMusic();

            // Screen Transition with fade effect
            lockScreen.classList.remove('active-screen');
            lockScreen.classList.add('hidden-screen');
            
            setTimeout(() => {
                birthdayScreen.classList.remove('hidden-screen');
                birthdayScreen.classList.add('active-screen');
                triggerConfettiExplosion();
            }, 500);

        } else {
            // ERROR: Wrong Password -> Shake & Device Vibration
            triggerErrorFeedback();
        }
    }

    function triggerErrorFeedback() {
        // Device Vibration Web API (if supported)
        if (navigator.vibrate) {
            navigator.vibrate([120, 80, 120, 80, 200]);
        }

        // Add Error Shake Animation to Passcode Container
        passcodeBoxContainer.classList.add('error-shake');
        passcodeDots.forEach(dot => dot.classList.add('error-dot'));

        setTimeout(() => {
            passcodeBoxContainer.classList.remove('error-shake');
            passcodeDots.forEach(dot => dot.classList.remove('error-dot'));
            currentInputPin = '';
            updatePasscodeDotsDisplay();
        }, 600);
    }

    // --- 4. MUSIC TOGGLE LOGIC ---
    let isMusicPlaying = false;
    function tryPlayMusic() {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggleBtn.querySelector('.music-text').textContent = 'Music On 🎵';
        }).catch(err => {
            console.log('Autoplay blocked by browser policy:', err);
        });
    }

    musicToggleBtn.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            isMusicPlaying = false;
            musicToggleBtn.querySelector('.music-text').textContent = 'Music Off 🔇';
        } else {
            bgMusic.play();
            isMusicPlaying = true;
            musicToggleBtn.querySelector('.music-text').textContent = 'Music On 🎵';
        }
    });

    // --- 5. PHOTO UPLOAD & PREVIEW LOGIC FOR ALL 3 POLAROIDS ---
    setupPhotoUpload('lock-photo-input', 'lock-photo-preview');
    setupPhotoUpload('upload-photo-1', 'photo-preview-1');
    setupPhotoUpload('upload-photo-2', 'photo-preview-2');

    function setupPhotoUpload(inputId, imgId) {
        const input = document.getElementById(inputId);
        const img = document.getElementById(imgId);
        if (input && img) {
            input.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        img.src = event.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    }

    // --- 6. RED CRYSTAL "TAP KARO 💋" BUTTONS INTERACTION ---
    const tapKaroBtns = document.querySelectorAll('.tap-karo-btn');
    tapKaroBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Open Page 3 / Modal
            surpriseModal.classList.remove('hidden-modal');
            triggerConfettiExplosion();
            
            // Device vibration on tap karo
            if (navigator.vibrate) {
                navigator.vibrate(80);
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        surpriseModal.classList.add('hidden-modal');
    });

    document.getElementById('replay-confetti-btn').addEventListener('click', () => {
        triggerConfettiExplosion();
    });

    // --- 7. CONFETTI FIREWORKS CANVAS ENGINE ---
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let confettiParticles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function triggerConfettiExplosion() {
        confettiParticles = [];
        const colors = ['#ff1e4b', '#ffd700', '#00e5ff', '#ffffff', '#ff69b4', '#b80027'];
        for (let i = 0; i < 120; i++) {
            confettiParticles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                vx: (Math.random() - 0.5) * 16,
                vy: (Math.random() - 0.8) * 18,
                size: Math.random() * 10 + 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rSpeed: (Math.random() - 0.5) * 10,
                opacity: 1
            });
        }
        animateConfetti();
    }

    let confettiAnimationId = null;
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;

        confettiParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.3; // Gravity
            p.rotation += p.rSpeed;
            p.opacity -= 0.008;

            if (p.opacity > 0) {
                active = true;
                ctx.save();
                ctx.globalAlpha = p.opacity;
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            }
        });

        if (active) {
            confettiAnimationId = requestAnimationFrame(animateConfetti);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    // Web Audio Synthesized Click Sound (no external file needed)
    function playClickSound() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const audioCtx = new AudioCtx();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
        } catch (e) {
            // Audio context fallback
        }
    }
});
