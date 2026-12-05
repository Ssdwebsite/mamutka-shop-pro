
/* =====================================
   FALLING BRAND NAMES
===================================== */

const brands = [
    "LOUIS VUITTON",
    "GUCCI",
    "PRADA",
    "DIOR",
    "VALENTINO",
    "CHANEL",
    "VERSACE",
    "BURBERRY",
    "ARMANI",
    "HERMES"
];

const background = document.getElementById("fallingBrands");

for (let i = 0; i < 22; i++) {
    const brand = document.createElement("div");

    brand.className = "falling-brand";
    brand.textContent = brands[Math.floor(Math.random() * brands.length)];

    brand.style.left = Math.random() * 100 + "%";
    brand.style.fontSize = (12 + Math.random() * 17) + "px";
    brand.style.animationDuration = (15 + Math.random() * 20) + "s";
    brand.style.animationDelay = (-Math.random() * 25) + "s";

    background.appendChild(brand);
}


/* =====================================
   INTRO ANIMATION
===================================== */

window.addEventListener("load", () => {
    const intro = document.getElementById("intro");

    setTimeout(() => {
        intro.classList.add("hide");

        setTimeout(() => {
            intro.remove();
        }, 1100);

    }, 4100);
});


/* =====================================
   MOBILE MENU
===================================== */

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

menuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");

    menuButton.textContent =
        mobileMenu.classList.contains("open") ? "✕" : "☰";
});

mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuButton.textContent = "☰";
    });
});


/* =====================================
   PRODUCT SLIDERS
===================================== */

const sliders = document.querySelectorAll(".product-slider");

sliders.forEach(slider => {
    let autoScroll;

    function startAutoScroll() {
        stopAutoScroll();

        autoScroll = setInterval(() => {
            if (slider.matches(":hover") || slider.matches(":active")) {
                return;
            }

            const maxScroll = slider.scrollWidth - slider.clientWidth;

            if (maxScroll <= 0) return;

            if (slider.scrollLeft >= maxScroll - 5) {
                slider.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
            } else {
                slider.scrollBy({
                    left: 1,
                    behavior: "auto"
                });
            }
        }, 25);
    }

    function stopAutoScroll() {
        clearInterval(autoScroll);
    }

    slider.addEventListener("mouseenter", stopAutoScroll);
    slider.addEventListener("mouseleave", startAutoScroll);
    slider.addEventListener("touchstart", stopAutoScroll, { passive: true });

    slider.addEventListener("touchend", () => {
        setTimeout(startAutoScroll, 2500);
    }, { passive: true });

    startAutoScroll();
});


/* =====================================
   SLIDER BUTTONS
===================================== */

document.querySelectorAll(".slider-btn").forEach(button => {
    button.addEventListener("click", () => {
        const sliderId = button.dataset.slider;
        const direction = Number(button.dataset.direction);

        const slider = document.getElementById(sliderId);

        if (!slider) return;

        slider.scrollBy({
            left: direction * (slider.clientWidth * 0.8),
            behavior: "smooth"
        });
    });
});


/* =====================================
   TELEGRAM ORDER
===================================== */

const TELEGRAM_USERNAME = "hhtcZunx";

function sendTelegramOrder(product, price) {
    const message =
        `Здравствуйте! Хочу заказать:\n` +
        `Товар: ${product}\n` +
        `Цена: ${price}`;

    const url =
        `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
}


/* =====================================
   CLOTHES ORDER
===================================== */

document.querySelectorAll(
    ".order-button:not(.perfume-order)"
).forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = button.dataset.price;

        sendTelegramOrder(name, price);
    });
});


/* =====================================
   PERFUME ORDER
===================================== */

document.querySelectorAll(".perfume-order").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const selectId = button.dataset.select;
        const select = document.getElementById(selectId);

        if (!select) return;

        const volume = select.value;

        sendTelegramOrder(name, volume);
    });
});


/* =====================================
   IMAGE FALLBACK
===================================== */

document.querySelectorAll(".product-image img").forEach(img => {
    img.addEventListener("error", () => {
        img.style.display = "none";
    });

    img.addEventListener("load", () => {
        img.style.display = "block";
    });
});
