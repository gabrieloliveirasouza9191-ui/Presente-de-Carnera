document.addEventListener("DOMContentLoaded", () => {
    const welcomeScreen = document.getElementById("welcome-screen");
    const mainScreen = document.getElementById("main-screen");
    const openBtn = document.getElementById("open-btn");
    const giftBtn = document.getElementById("gift-btn");
    const readLetterBtn = document.getElementById("read-letter-btn");
    const envelopeWrapper = document.getElementById("envelope-wrapper");
    const bgMusic = document.getElementById("bg-music");
    const audioToggle = document.getElementById("audio-toggle");
    const starsContainer = document.querySelector(".stars-container");

    const typewriterTextElement = document.getElementById("typewriter-text");
    const fullText = "Obrigado por fazer parte da minha vida. Espero que seu novo ciclo seja cheio de realizações, felicidade, saúde, boas lembranças e muitos momentos especiais. Continue sendo essa pessoa incrível. Feliz aniversário! ❤️";

    createStarsBackground();

    function triggerOpenGift() {
        giftBtn.classList.add("gift-opening");
        openBtn.style.opacity = "0";
        openBtn.style.pointerEvents = "none";

        bgMusic.play().catch(err => console.log("Áudio bloqueado pelo navegador:", err));

        setTimeout(() => {
            welcomeScreen.style.opacity = "0";
            setTimeout(() => {
                welcomeScreen.classList.add("hidden");
                mainScreen.classList.remove("hidden");
            }, 800);
        }, 1000);
    }

    openBtn.addEventListener("click", triggerOpenGift);
    giftBtn.addEventListener("click", triggerOpenGift);

    readLetterBtn.addEventListener("click", () => {
        readLetterBtn.style.display = "none";
        envelopeWrapper.classList.remove("hidden-element");
        envelopeWrapper.classList.add("visible-element");
        
        setTimeout(() => {
            startTypewriter(typewriterTextElement, fullText, 45);
        }, 800);
    });

    function startTypewriter(element, text, speed) {
        let i = 0;
        element.innerHTML = "";
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    audioToggle.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            audioToggle.classList.remove("audio-muted");
            audioToggle.innerText = "🎵";
        } else {
            bgMusic.pause();
            audioToggle.classList.add("audio-muted");
            audioToggle.innerText = "🔇";
        }
    });

    function createStarsBackground() {
        const starsCount = 45;
        for (let i = 0; i < starsCount; i++) {
            const star = document.createElement("div");
            star.classList.add("star");
            
            star.style.top = `${Math.random() * 100}%`;
            star.style.left = `${Math.random() * 100}%`;
            
            const size = Math.random() * 3 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            
            star.style.animationDelay = `${Math.random() * 3}s`;
            star.style.animationDuration = `${Math.random() * 3 + 2}s`;

            starsContainer.appendChild(star);
        }
    }
});