document.addEventListener("DOMContentLoaded", () => {

    // Main elements
    const snowContainer = document.getElementById("snowContainer");
    const openGiftButton = document.getElementById("openGiftButton");
    const messageSection = document.getElementById("messageSection");
    const celebrateButton = document.getElementById("celebrateButton");
    const closingMessage = document.getElementById("closingMessage");
    const whatsappButton = document.getElementById("whatsappButton");
    const copyLinkButton = document.getElementById("copyLinkButton");
    const toastMessage = document.getElementById("toastMessage");

    // --------------------------------------------------
    // 1. CREATE FALLING SNOW
    // --------------------------------------------------

    function createSnow() {

        if (!snowContainer) return;

        const snowflakeCount = window.innerWidth < 600 ? 35 : 65;

        for (let i = 0; i < snowflakeCount; i++) {

            const snowflake = document.createElement("span");

            snowflake.className = "snowflake";
            snowflake.textContent = Math.random() > 0.5 ? "❄" : "•";

            const size = Math.random() * 12 + 5;
            const duration = Math.random() * 12 + 8;
            const delay = Math.random() * 12;

            snowflake.style.left = Math.random() * 100 + "%";
            snowflake.style.fontSize = size + "px";
            snowflake.style.animationDuration = duration + "s";
            snowflake.style.animationDelay = "-" + delay + "s";
            snowflake.style.opacity = Math.random() * 0.6 + 0.2;

            snowContainer.appendChild(snowflake);
        }
    }

    createSnow();


    // --------------------------------------------------
    // 2. REVEAL THE CHRISTMAS SURPRISE
    // --------------------------------------------------

    if (openGiftButton && messageSection) {

        openGiftButton.addEventListener("click", () => {

            messageSection.classList.add("revealed");

            openGiftButton.innerHTML = "✨ Surprise Unwrapped!";

            messageSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            showToast("Your Christmas surprise is here! 🎄");

        });
    }


    // --------------------------------------------------
    // 3. TOAST NOTIFICATION
    // --------------------------------------------------

    let toastTimer;

    function showToast(message) {

        if (!toastMessage) return;

        toastMessage.textContent = message;
        toastMessage.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toastMessage.classList.remove("show");
        }, 3000);
    }


    // --------------------------------------------------
    // 4. FIREWORKS CANVAS
    // --------------------------------------------------

    const canvas = document.getElementById("fireworksCanvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    let fireworks = [];
    let particles = [];
    let animationRunning = false;
    let animationFrame;
    let celebrationTimeout;

    function resizeCanvas() {

        if (!canvas || !ctx) return;

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * pixelRatio;
        canvas.height = window.innerHeight * pixelRatio;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);


    class Firework {

        constructor(startX, targetX, targetY) {

            this.x = startX;
            this.y = window.innerHeight;

            this.targetX = targetX;
            this.targetY = targetY;

            this.speed = 5 + Math.random() * 3;
            this.angle = Math.atan2(
                targetY - this.y,
                targetX - this.x
            );

            this.velocityX = Math.cos(this.angle) * this.speed;
            this.velocityY = Math.sin(this.angle) * this.speed;

            this.distance = Math.hypot(
                targetX - startX,
                targetY - this.y
            );

            this.travelled = 0;

            this.color = [
                "#f4df9c",
                "#d9b76a",
                "#ffffff",
                "#c52b40",
                "#36c78a"
            ][Math.floor(Math.random() * 5)];
        }

        update() {

            this.x += this.velocityX;
            this.y += this.velocityY;

            this.travelled += this.speed;

            if (this.travelled >= this.distance) {
                this.explode();
                return false;
            }

            return true;
        }

        draw() {

            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);

            ctx.fillStyle = this.color;
            ctx.fill();
        }

        explode() {

            const particleCount = 55 + Math.floor(Math.random() * 35);

            for (let i = 0; i < particleCount; i++) {

                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 5 + 1;

                particles.push(
                    new Particle(
                        this.x,
                        this.y,
                        Math.cos(angle) * speed,
                        Math.sin(angle) * speed,
                        this.color
                    )
                );
            }
        }
    }


    class Particle {

        constructor(x, y, velocityX, velocityY, color) {

            this.x = x;
            this.y = y;

            this.velocityX = velocityX;
            this.velocityY = velocityY;

            this.color = color;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.009;
            this.gravity = 0.045;
            this.size = Math.random() * 2 + 1;
        }

        update() {

            this.velocityX *= 0.985;
            this.velocityY *= 0.985;

            this.velocityY += this.gravity;

            this.x += this.velocityX;
            this.y += this.velocityY;

            this.alpha -= this.decay;

            return this.alpha > 0;
        }

        draw() {

            ctx.save();

            ctx.globalAlpha = Math.max(this.alpha, 0);
            ctx.fillStyle = this.color;

            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }


    function launchFirework() {

        const startX = Math.random() * window.innerWidth;
        const targetX = Math.random() * window.innerWidth;

        const targetY =
            Math.random() * (window.innerHeight * 0.55) + 50;

        fireworks.push(
            new Firework(startX, targetX, targetY)
        );
    }


    function animateFireworks() {

        if (!ctx) return;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        fireworks = fireworks.filter(firework => {

            const active = firework.update();

            if (active) {
                firework.draw();
            }

            return active;
        });

        particles = particles.filter(particle => {

            const active = particle.update();

            if (active) {
                particle.draw();
            }

            return active;
        });

        if (animationRunning || fireworks.length || particles.length) {
            animationFrame = requestAnimationFrame(animateFireworks);
        } else {
            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );
        }
    }


    function startCelebration() {

        if (!canvas || !ctx) return;

        clearTimeout(celebrationTimeout);

        animationRunning = true;

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        fireworks = [];
        particles = [];

        animateFireworks();

        // Launch a sequence of fireworks
        let launches = 0;

        const launchInterval = setInterval(() => {

            launchFirework();
            launches++;

            if (launches >= 18) {
                clearInterval(launchInterval);
            }

        }, 280);

        // Stop creating new fireworks after the celebration
        celebrationTimeout = setTimeout(() => {

            animationRunning = false;

        }, 6500);
    }


    // --------------------------------------------------
    // 5. CELEBRATE 2027 BUTTON
    // --------------------------------------------------

    if (celebrateButton) {

        celebrateButton.addEventListener("click", () => {

            startCelebration();

            if (closingMessage) {
                closingMessage.classList.add("show");
            }

            celebrateButton.textContent = "🎆 More celebrations!";

            showToast("Happy New Year 2027! 🎉");

        });
    }


    // --------------------------------------------------
    // 6. WHATSAPP SHARING
    // --------------------------------------------------

    if (whatsappButton) {

        whatsappButton.addEventListener("click", () => {

            const pageUrl = window.location.href;

            const shareMessage =
                "🎄 Merry Christmas and Happy New Year 2027! ✨\n\n" +
                "A special festive greeting from Pajim Agency Limited.\n\n" +
                "Wishing you joy, good health, success and beautiful new beginnings in 2027!\n\n" +
                "Open your Christmas surprise here:\n" +
                pageUrl;

            const whatsappUrl =
                "https://wa.me/?text=" +
                encodeURIComponent(shareMessage);

            window.open(
                whatsappUrl,
                "_blank",
                "noopener,noreferrer"
            );
        });
    }


    // --------------------------------------------------
    // 7. COPY WEBSITE LINK
    // --------------------------------------------------

    async function copyWebsiteLink() {

        const pageUrl = window.location.href;

        try {

            if (navigator.clipboard && window.isSecureContext) {

                await navigator.clipboard.writeText(pageUrl);

            } else {

                const temporaryInput = document.createElement("textarea");

                temporaryInput.value = pageUrl;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);

                temporaryInput.focus();
                temporaryInput.select();

                const copied = document.execCommand("copy");

                temporaryInput.remove();

                if (!copied) {
                    throw new Error("Copy command was unsuccessful");
                }
            }

            showToast("Website link copied successfully! 🔗");

        } catch (error) {

            showToast("Unable to copy automatically. Please copy the address from your browser.");

        }
    }


    if (copyLinkButton) {

        copyLinkButton.addEventListener("click", copyWebsiteLink);

    }

});