
let currentPage = 0;
const slider = document.getElementById("slider");
const totalPages = document.querySelectorAll(".page").length;
const pageTitles = [
    "",                             // Page 1 (Cover)
    "Unit Introduction",            // Page 2
    "Choose a Topic",               // Page 3
    "Read",                         // Page 4
    "Share and Learn",              // Page 5
    "Apprentice Text 1",            // Page 6
    "Build Automaticity",           // Page 7
    "Accountable/Decodable Text"    // Page 8
];


function updateSlide() {
    slider.style.transform = `translateX(-${currentPage * 100}vw)`;

    // ADD THIS ↓
    const pageTitleEl = document.getElementById("pageTitle");
    pageTitleEl.textContent = pageTitles[currentPage] || "";
}


function nextPage() {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updateSlide();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        updateSlide();
    }
}

// ---- Swipe support (ADD ONLY THIS) ----
let startX = 0;
let endX = 0;

slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
        nextPage();   // swipe left
    } 
    else if (endX - startX > 50) {
        prevPage();   // swipe right
    }
});

updateSlide();


