document.addEventListener("DOMContentLoaded", function () {

    // FLOATING ETERNITY SYMBOLS

    const floatingContainer = document.querySelector(".floating-symbols");

    if (floatingContainer) {
        const symbols = ["∞", "✦", "♡", "✧"];

        for (let i = 0; i < 22; i++) {
            const symbol = document.createElement("span");

            symbol.classList.add("floating-symbol");
            symbol.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            symbol.style.left = Math.random() * 100 + "%";
            symbol.style.fontSize = (12 + Math.random() * 22) + "px";
            symbol.style.animationDuration = (8 + Math.random() * 12) + "s";
            symbol.style.animationDelay = (Math.random() * 10) + "s";

            floatingContainer.appendChild(symbol);
        }
    }


    // MUSIC AUTOPLAY + PLAY / PAUSE

    const music = document.getElementById("backgroundMusic");
    const musicButtons = document.querySelectorAll("[data-music-toggle]");

    function setMusicLabels(playing) {
        musicButtons.forEach(function (btn) {
            btn.textContent = playing ? "♫ Pause Music" : "♫ Play Music";
        });
    }

    function tryPlayMusic() {
        if (!music) return;
        music.play().then(function () {
            setMusicLabels(true);
        }).catch(function () {
            setMusicLabels(false);
        });
    }

    if (music) {
        tryPlayMusic();

        const onFirstGesture = function () {
            if (music.paused) {
                tryPlayMusic();
            }
            document.removeEventListener("pointerdown", onFirstGesture);
            document.removeEventListener("keydown", onFirstGesture);
        };

        document.addEventListener("pointerdown", onFirstGesture);
        document.addEventListener("keydown", onFirstGesture);
    }

    musicButtons.forEach(function (button) {
        button.addEventListener("click", function (e) {
            e.stopPropagation();
            if (!music) return;
            if (music.paused) {
                tryPlayMusic();
            } else {
                music.pause();
                setMusicLabels(false);
            }
        });
    });


    // SPARKLE BURST HELPER

    function triggerSparkleBurst(originEl) {
        const chars = ["✦", "♡", "✧", "∞", "✨"];
        const rect = originEl
            ? originEl.getBoundingClientRect()
            : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };

        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;

        for (let i = 0; i < 24; i++) {
            const sparkle = document.createElement("span");
            const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.35;
            const distance = 70 + Math.random() * 110;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance - 30;

            sparkle.className = "sparkle-particle";
            sparkle.textContent = chars[i % chars.length];
            sparkle.style.left = startX + "px";
            sparkle.style.top = startY + "px";
            sparkle.style.fontSize = (14 + Math.random() * 14) + "px";
            sparkle.style.setProperty("--tx", tx.toFixed(1) + "px");
            sparkle.style.setProperty("--ty", ty.toFixed(1) + "px");

            document.body.appendChild(sparkle);

            setTimeout(function () {
                sparkle.remove();
            }, 1150);
        }
    }


    // BIRTHDAY WISH REVEAL ON BIRTHDAY PAGE

    const makeWishBtn = document.getElementById("makeWishBtn");
    const birthdayWishNote = document.getElementById("birthdayWishNote");

    if (makeWishBtn && birthdayWishNote) {
        makeWishBtn.addEventListener("click", function () {
            birthdayWishNote.hidden = false;
            makeWishBtn.textContent = "✨ Wish Sent to the Stars";
            makeWishBtn.disabled = true;

            triggerSparkleBurst(makeWishBtn);

            birthdayWishNote.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }


    // LAST SURPRISE / GIFT REVEAL

    const giftButton = document.getElementById("giftButton");
    const giftMessage = document.getElementById("giftMessage");

    if (giftButton && giftMessage) {
        giftButton.addEventListener("click", function () {

            giftMessage.hidden = false;
            giftButton.textContent = "Surprise Opened ♡";
            giftButton.disabled = true;

            triggerSparkleBurst(giftButton);

            giftMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });
    }


    // PHOTO LIGHTBOX ON MEMORIES GALLERY

    const galleryCards = document.querySelectorAll(".gallery .memory-card");
    let lightbox = document.getElementById("photoLightbox");

    if (galleryCards.length > 0 && !lightbox) {
        lightbox = document.createElement("div");
        lightbox.id = "photoLightbox";
        lightbox.className = "lightbox-overlay";
        lightbox.hidden = true;
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.innerHTML =
            '<div class="lightbox-box">' +
                '<button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close photo">&times;</button>' +
                '<img id="lightboxImg" src="" alt="">' +
                '<p class="lightbox-caption" id="lightboxCaption"></p>' +
            '</div>';
        document.body.appendChild(lightbox);
    }

    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.hidden = true;
        if (lightboxImg) lightboxImg.src = "";
    }

    galleryCards.forEach(function (card) {
        const img = card.querySelector("img");
        const title = card.querySelector("h3");
        if (!img) return;

        card.style.cursor = "pointer";
        card.addEventListener("click", function (e) {
            e.stopPropagation();
            if (!lightbox || !lightboxImg || !lightboxCaption) return;
            lightboxImg.src = img.getAttribute("src");
            lightboxImg.alt = img.getAttribute("alt") || "Memory photo";
            lightboxCaption.textContent = title ? title.textContent : "";
            lightbox.hidden = false;
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener("click", function (e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lightbox && !lightbox.hidden) {
            closeLightbox();
        }
    });

});