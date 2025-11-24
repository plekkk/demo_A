// =======================
//        LOGIN
// =======================
const correctPassword = "26122004";

const loginBtn = document.getElementById("btn-login");
const errorMsg = document.getElementById("error-msg");

loginBtn.addEventListener("click", () => {
    const input = document.getElementById("pass").value;

    if (input === correctPassword) {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("slide-container").classList.remove("hidden");
        updateSlide();
    } else {
        errorMsg.textContent = "coba lagi yaa, jangan lah sampe salah lagiii";
    }
});

// =======================
//      SLIDE LOGIC
// =======================
let currentSlide = 1;
const totalSlides = 4;

const video = document.querySelector("#slide2 video");  
const audio = document.getElementById("lagu");

// UPDATE SLIDE
function updateSlide() {

    // tampilkan hanya slide aktif
    document.querySelectorAll(".slide").forEach((slide, index) => {
        slide.style.display = (index + 1 === currentSlide) ? "block" : "none";
    });

    // ================= VIDEO SLIDE 2 =================
    if (currentSlide === 2) {
        video.muted = false; 
        video.currentTime = 0;
        video.play().catch(()=>{});
    } else {
        video.pause();
        video.muted = true;  
    }

    // ================= MUSIK SLIDE 3 & 4 =================
    if (currentSlide === 3 || currentSlide === 4) {
        audio.play().catch(()=>{});
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}

// NEXT SLIDE
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

// PREVIOUS SLIDE
function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

// =======================
// KLIK UNTUK NEXT
// =======================
document.addEventListener("click", () => {
    if (!document.getElementById("login-container").classList.contains("hidden")) return;
    nextSlide();
});

// =======================
// TOMBOL PREV/NEXT
// =======================
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

if (btnPrev && btnNext) {
    btnPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        prevSlide();
    });

    btnNext.addEventListener("click", (e) => {
        e.stopPropagation();
        nextSlide();
    });
}

// =======================
// SWIPE UNTUK HP
// =======================
// =======================
// SWIPE NAVIGATION UNTUK HP
// =======================

let startX = 0;
let endX = 0;
let threshold = 60; // minimal jarak geser agar dihitung swipe

document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;

    let diff = endX - startX;

    // Geser ke kanan → PREV
    if (diff > threshold) {
        prevSlide();
    }

    // Geser ke kiri → NEXT
    if (diff < -threshold) {
        nextSlide();
    }
});