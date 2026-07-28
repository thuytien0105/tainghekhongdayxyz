// ===============================
// 1. Gallery - Đổi ảnh khi nhấp thumbnail
// ===============================

const bigImage = document.getElementById("bigImage");
const thumbnails = document.querySelectorAll(".thumbnails img");

thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
        bigImage.src = thumbnail.src;
    });
});


// ===============================
// 2. Scroll Effect cho Header
// ===============================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ===============================
// 3. Animation Features khi cuộn
// ===============================

const featureBoxes = document.querySelectorAll(".feature-box");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.3
});

featureBoxes.forEach((box) => {
    observer.observe(box);
});