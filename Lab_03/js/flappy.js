document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');

    const gameOverPanel = document.getElementById('gameover-panel');
    const recordBanner = document.getElementById('record-banner');
    const finalScoreEl = document.getElementById('final-score');
    const bestScoreEl = document.getElementById('best-score');
    const leaderboardList = document.getElementById('leaderboard-list');
    const restartBtn = document.getElementById('restart-btn');

    // 1. ŁADOWANIE GRAFIK I DŹWIĘKÓW Z FOLDERU ASSETS

    const loadImage = (src) => {
        const img = new Image();
        img.src = src;
        return img;
    };

    const sprites = {
        bg: loadImage('assets/Flappy Bird/background-day.png'),
        base: loadImage('assets/Flappy Bird/base.png'),
        pipe: loadImage('assets/Flappy Bird/pipe-green.png'),
        bird: [
            loadImage('assets/Flappy Bird/yellowbird-upflap.png'),
            loadImage('assets/Flappy Bird/yellowbird-midflap.png'),
            loadImage('assets/Flappy Bird/yellowbird-downflap.png'),
            loadImage('assets/Flappy Bird/yellowbird-midflap.png')
        ],
        message: loadImage('assets/UI/message.png'),
        gameover: loadImage('assets/UI/gameover.png'),
        numbers: Array.from({ length: 10 }, (_, i) => loadImage(`assets/UI/Numbers/${i}.png`))
    };

    const sounds = {
        wing: new Audio('assets/Sound Efects/wing.wav'),
        point: new Audio('assets/Sound Efects/point.wav'),
        hit: new Audio('assets/Sound Efects/hit.wav'),
        die: new Audio('assets/Sound Efects/die.wav'),
        swoosh: new Audio('assets/Sound Efects/swoosh.wav')
    };

    const playSound = (sound) => {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    };

    let musicInterval = null;
    let audioCtx = null;

    //syntezator wbudowany w przeglądarkę, który na bieżąco generuje w tle zapętloną, 8-bitową melodię
    const startBackgroundMusic = () => {
        if (musicInterval) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();

        const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63];
        let step = 0;
        musicInterval = setInterval(() => {
            if (gameState !== 'PLAYING') return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = notes[step % notes.length];
            gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.25);
            step++;
        }, 320);
    };

    // 2. RESPONSYWNE WYMIARY PLANSZY I STAN GRY

    const STORAGE_KEY = 'flappy_top5_scores';

    let groundHeight = 100;
    let groundY = 540;

    let gameState = 'READY'; // 'READY' | 'PLAYING' | 'DYING' | 'RECORD_SPIN' | 'GAMEOVER'
    let score = 0;
    let isNewRecord = false;
    let spinTimeLeft = 0;
    let lastTimestamp = 0;
    let baseOffsetX = 0;

    const bird = {
        x: 90,
        y: 260,
        width: 38,
        height: 27,
        velocity: 0,
        gravity: 0.36,
        jumpStrength: -7.0,
        rotation: 0,
        frameIndex: 1,
        frameTimer: 0
    };

    let pipes = [];
    let boosts = [];
    let enemies = [];
    let spawnTimer = 0;
    let ghostTimer = 0;
    let fastForwardTimer = 0;

    // Dopasowanie canvas do aktualnego okna (telefon / komputer / obrót ekranu)
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        groundHeight = Math.max(76, Math.min(112, Math.floor(canvas.height * 0.16)));
        groundY = canvas.height - groundHeight;
        bird.x = Math.max(60, Math.min(180, Math.floor(canvas.width * 0.22)));

        if (gameState === 'READY') {
            bird.y = groundY * 0.48;
        } else if (bird.y + bird.height > groundY) {
            bird.y = groundY - bird.height;
        }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const getTopScores = () => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    };

    const saveScoreToTop5 = (newScore) => {
        const scores = getTopScores();
        const previousBest = scores.length > 0 ? scores[0] : 0;
        const beatRecord = newScore > previousBest && newScore > 0;

        if (newScore > 0) {
            scores.push(newScore);
            scores.sort((a, b) => b - a);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(scores.slice(0, 5)));
        }
        return beatRecord;
    };


    // 3. STEROWANIE (SPACJA + DOTYK / MYSZ Z REMOVE EVENT LISTENER)

    const handleKeyDown = (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            triggerFlap();
        }
    };

    const handlePointerDown = (e) => {
        e.preventDefault();
        triggerFlap();
    };

    const bindControls = () => {
        window.addEventListener('keydown', handleKeyDown);
        canvas.addEventListener('pointerdown', handlePointerDown);
    };

    const unbindControls = () => {
        window.removeEventListener('keydown', handleKeyDown);
        canvas.removeEventListener('pointerdown', handlePointerDown);
    };

    const triggerFlap = () => {
        if (gameState === 'READY') {
            gameState = 'PLAYING';
            playSound(sounds.swoosh);
            startBackgroundMusic();
            bird.velocity = bird.jumpStrength;
            playSound(sounds.wing);
        } else if (gameState === 'PLAYING') {
            bird.velocity = bird.jumpStrength;
            playSound(sounds.wing);
        }
    };

    // 4. GENEROWANIE RUR, BOOSTÓW I LATAJĄCYCH PRZESZKÓD

    const spawnObstacleSet = () => {
        const gapHeight = Math.max(135, Math.min(185, Math.floor(groundY * 0.28)));
        const margin = Math.max(55, Math.floor(groundY * 0.1));
        const maxTopHeight = Math.max(margin + 10, groundY - gapHeight - margin);
        const topHeight = Math.floor(Math.random() * (maxTopHeight - margin + 1)) + margin;

        pipes.push({
            x: canvas.width + 20,
            width: 60,
            topHeight: topHeight,
            bottomY: topHeight + gapHeight,
            passed: false
        });

        if (Math.random() < 0.45) {
            const type = Math.random() < 0.5 ? 'GHOST' : 'FAST';
            boosts.push({
                x: canvas.width + 50,
                y: topHeight + gapHeight / 2,
                radius: 13,
                type: type
            });
        }

        if (score >= 3 && Math.random() < 0.4) {
            enemies.push({
                x: canvas.width + 180,
                y: Math.floor(Math.random() * Math.max(60, groundY - 120)) + 60,
                width: 34,
                height: 24,
                speed: 4.5
            });
        }
    };

    const triggerCrash = () => {
        if (gameState !== 'PLAYING') return;
        gameState = 'DYING';
        unbindControls();
        playSound(sounds.hit);
        setTimeout(() => playSound(sounds.die), 180);
        bird.velocity = 2;
    };

    //Finish oraz obsługa nowego rekordu
    const finishRun = () => {
        isNewRecord = saveScoreToTop5(score);
        if (isNewRecord) {
            gameState = 'RECORD_SPIN';
            spinTimeLeft = 3.0;
            bird.y = groundY * 0.45;
            bird.rotation = 0;
        } else {
            showGameOverScreen();
        }
    };

    const showGameOverScreen = () => {
        gameState = 'GAMEOVER';
        const topScores = getTopScores();
        finalScoreEl.textContent = score;
        bestScoreEl.textContent = topScores.length > 0 ? topScores[0] : score;
        recordBanner.hidden = !isNewRecord;

        leaderboardList.innerHTML = '';
        if (topScores.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'Brak zapisanych wyników';
            leaderboardList.appendChild(li);
        } else {
            topScores.forEach((val) => {
                const li = document.createElement('li');
                li.textContent = `${val} pkt`;
                leaderboardList.appendChild(li);
            });
        }

        gameOverPanel.hidden = false;
    };

    const resetGame = () => {
        unbindControls();
        gameOverPanel.hidden = true;
        recordBanner.hidden = true;
        score = 0;
        isNewRecord = false;
        pipes = [];
        boosts = [];
        enemies = [];
        spawnTimer = 0;
        ghostTimer = 0;
        fastForwardTimer = 0;

        bird.y = groundY * 0.48;
        bird.velocity = 0;
        bird.rotation = 0;
        gameState = 'READY';
        bindControls();
    };

    restartBtn.addEventListener('click', resetGame);

    // 5. AKTUALIZACJA LOGIKI (FIZYKA + KOLIZJE)

    const update = (dt) => {
        // Normalizacja względem 60 FPS (jednakowa prędkość na 60 Hz i 120/144 Hz)
        const step = dt * 60;

        if (gameState === 'READY' || gameState === 'PLAYING' || gameState === 'RECORD_SPIN') {
            bird.frameTimer += dt;
            if (bird.frameTimer >= 0.11) {
                bird.frameIndex = (bird.frameIndex + 1) % sprites.bird.length;
                bird.frameTimer = 0;
            }
        }

        if (gameState === 'READY' || gameState === 'PLAYING') {
            const scrollSpeed = fastForwardTimer > 0 ? 7.8 : 2.8;
            baseOffsetX -= scrollSpeed * step;
        }

        if (gameState === 'READY') {
            bird.y = groundY * 0.48 + Math.sin(performance.now() / 220) * 8;
            return;
        }

        if (gameState === 'PLAYING') {
            if (ghostTimer > 0) ghostTimer = Math.max(0, ghostTimer - dt);
            if (fastForwardTimer > 0) fastForwardTimer = Math.max(0, fastForwardTimer - dt);

            const currentSpeed = fastForwardTimer > 0 ? 7.8 : 2.8;

            if (fastForwardTimer > 0) {
                bird.velocity = 0;
                bird.rotation = 0;
            } else {
                bird.velocity += bird.gravity * step;
                bird.y += bird.velocity * step;
                bird.rotation = Math.min(Math.PI / 2, Math.max(-0.45, bird.velocity * 0.08));
            }

            if (bird.y < 0) {
                bird.y = 0;
                bird.velocity = 0;
            }
            if (bird.y + bird.height >= groundY) {
                bird.y = groundY - bird.height;
                playSound(sounds.hit);
                unbindControls();
                finishRun();
                return;
            }

            spawnTimer += dt * (fastForwardTimer > 0 ? 2.5 : 1);
            if (spawnTimer >= 1.65) {
                spawnObstacleSet();
                spawnTimer = 0;
            }

            pipes.forEach((pipe) => {
                pipe.x -= currentSpeed * step;

                if (!pipe.passed && pipe.x + pipe.width < bird.x) {
                    pipe.passed = true;
                    score++;
                    playSound(sounds.point);
                }

                if (ghostTimer <= 0 && fastForwardTimer <= 0) {
                    const hitX = bird.x + bird.width - 4 > pipe.x && bird.x + 4 < pipe.x + pipe.width;
                    const hitTop = bird.y + 4 < pipe.topHeight;
                    const hitBottom = bird.y + bird.height - 4 > pipe.bottomY;
                    if (hitX && (hitTop || hitBottom)) {
                        triggerCrash();
                    }
                }
            });
            pipes = pipes.filter((p) => p.x + p.width > -20);

            boosts.forEach((b) => {
                b.x -= currentSpeed * step;
                const dx = (bird.x + bird.width / 2) - b.x;
                const dy = (bird.y + bird.height / 2) - b.y;
                if (Math.hypot(dx, dy) < b.radius + 16) {
                    b.collected = true;
                    playSound(sounds.point);
                    if (b.type === 'GHOST') {
                        ghostTimer = 5.0;
                    } else if (b.type === 'FAST') {
                        fastForwardTimer = 1.1;
                        score += 3;
                    }
                }
            });
            boosts = boosts.filter((b) => !b.collected && b.x > -30);

            enemies.forEach((en) => {
                en.x -= (en.speed + (fastForwardTimer > 0 ? 4 : 0)) * step;
                if (ghostTimer <= 0 && fastForwardTimer <= 0) {
                    const hitX = bird.x + bird.width - 4 > en.x && bird.x + 4 < en.x + en.width;
                    const hitY = bird.y + bird.height - 4 > en.y && bird.y + 4 < en.y + en.height;
                    if (hitX && hitY) {
                        triggerCrash();
                    }
                }
            });
            enemies = enemies.filter((en) => en.x + en.width > -30);
        }

        if (gameState === 'DYING') {
            bird.velocity += bird.gravity * 1.3 * step;
            bird.y += bird.velocity * step;
            bird.rotation = Math.PI / 2;

            if (bird.y + bird.height >= groundY) {
                bird.y = groundY - bird.height;
                finishRun();
            }
        }

        if (gameState === 'RECORD_SPIN') {
            spinTimeLeft -= dt;
            bird.rotation += dt * Math.PI * 4;
            if (spinTimeLeft <= 0) {
                bird.rotation = 0;
                showGameOverScreen();
            }
        }
    };

    // 6. RYSOWANIE NA PEŁNOEKRANOWYM CANVAS

    const drawScoreTopRight = () => {
        const digits = String(score).split('');
        const digitW = 24;
        const digitH = 36;
        const totalW = digits.length * (digitW + 2);
        let startX = canvas.width - totalW - 20;

        digits.forEach((d) => {
            const img = sprites.numbers[Number(d)];
            if (img && img.complete) {
                ctx.drawImage(img, startX, 20, digitW, digitH);
            }
            startX += digitW + 2;
        });
    };

    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        //Kafelkowane tło (wypełnia każdy ekran bez rozciągania proporcji)
        if (sprites.bg.complete && sprites.bg.naturalHeight > 0) {
            const bgW = (sprites.bg.naturalWidth / sprites.bg.naturalHeight) * canvas.height;
            for (let x = 0; x < canvas.width; x += bgW) {
                ctx.drawImage(sprites.bg, x, 0, bgW + 1, canvas.height);
            }
        }

        //Rury
        ctx.save();
        if (ghostTimer > 0) ctx.globalAlpha = 0.35;

        pipes.forEach((pipe) => {
            if (sprites.pipe.complete) {
                ctx.drawImage(sprites.pipe, pipe.x, pipe.bottomY, pipe.width, groundY - pipe.bottomY);

                ctx.save();
                ctx.translate(pipe.x + pipe.width / 2, pipe.topHeight / 2);
                ctx.scale(1, -1);
                ctx.drawImage(sprites.pipe, -pipe.width / 2, -pipe.topHeight / 2, pipe.width, pipe.topHeight);
                ctx.restore();
            }
        });
        ctx.restore();

        //Boosty
        boosts.forEach((b) => {
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
            ctx.fillStyle = b.type === 'GHOST' ? '#38bdf8' : '#facc15';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
        });

        //Latające przeszkody
        enemies.forEach((en) => {
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(en.x, en.y, en.width, en.height);
        });

        //Płynnie kafelkowana ziemia
        if (sprites.base.complete && sprites.base.naturalHeight > 0) {
            const tileW = (sprites.base.naturalWidth / sprites.base.naturalHeight) * groundHeight;
            const offset = baseOffsetX % tileW;
            for (let x = offset; x < canvas.width + tileW; x += tileW) {
                ctx.drawImage(sprites.base, x, groundY, tileW + 1, groundHeight);
            }
        }

        //Ptak
        const currentBirdSprite = sprites.bird[bird.frameIndex];
        ctx.save();
        if (ghostTimer > 0) ctx.globalAlpha = 0.6;
        ctx.translate(bird.x + bird.width / 2, bird.y + bird.height / 2);
        ctx.rotate(bird.rotation);

        if (fastForwardTimer > 0) {
            ctx.fillStyle = 'rgba(250, 204, 21, 0.5)';
            ctx.fillRect(-55, -10, 40, 20);
        }

        if (currentBirdSprite && currentBirdSprite.complete) {
            ctx.drawImage(currentBirdSprite, -bird.width / 2, -bird.height / 2, bird.width, bird.height);
        }
        ctx.restore();

        //Informacja o aktywnym booście
        if (ghostTimer > 0) {
            ctx.fillStyle = '#38bdf8';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText(`DUCH: ${ghostTimer.toFixed(1)}s`, 18, 34);
        } else if (fastForwardTimer > 0) {
            ctx.fillStyle = '#facc15';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText('FAST FORWARD +3!', 18, 34);
        }

        // Ekran powitalny (wyśrodkowany i skalowany do okna)
        if (gameState === 'READY' && sprites.message.complete) {
            const msgH = Math.min(340, groundY * 0.68);
            const msgW = msgH * (sprites.message.naturalWidth / sprites.message.naturalHeight);
            ctx.drawImage(sprites.message, (canvas.width - msgW) / 2, (groundY - msgH) / 2, msgW, msgH);
        }

        // Celebracja pobicia rekordu
        if (gameState === 'RECORD_SPIN') {
            ctx.fillStyle = '#facc15';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('NOWY REKORD!', canvas.width / 2, Math.max(90, groundY * 0.25));
            ctx.textAlign = 'left';
        }

        // Napis Game Over nad panelem wyników
        if (gameState === 'GAMEOVER' && sprites.gameover.complete) {
            const goW = Math.min(260, canvas.width * 0.72);
            const goH = goW * (sprites.gameover.naturalHeight / sprites.gameover.naturalWidth);
            ctx.drawImage(sprites.gameover, (canvas.width - goW) / 2, Math.max(24, canvas.height * 0.08), goW, goH);
        }

        //Aktualny wynik w prawym górnym rogu
        drawScoreTopRight();
    };

    // 7. GŁÓWNA PĘTLA GRY (requestAnimationFrame)

    const gameLoop = (timestamp) => {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
        lastTimestamp = timestamp;

        update(dt);
        draw();
        requestAnimationFrame(gameLoop);
    };

    bindControls();
    requestAnimationFrame(gameLoop);
});