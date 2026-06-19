document.addEventListener("DOMContentLoaded", () => {

    const disclaimer = document.getElementById("disclaimer");
    const enterBtn = document.getElementById("enterBtn");

    const menuOverlay = document.getElementById("menuOverlay");
    const menuToggle = document.getElementById("menuToggle");

    const STORAGE_KEY = "aururah-entered";

    // ======================================================
    // DISCLAIMER
    // ======================================================

    const hasEntered = localStorage.getItem(STORAGE_KEY);

    if (hasEntered === "true") {
        disclaimer.style.display = "none";
    }

    enterBtn?.addEventListener("click", () => {

        localStorage.setItem(STORAGE_KEY, "true");

        disclaimer.classList.add("entered");

        setTimeout(() => {
            disclaimer.style.display = "none";
        }, 1200);

    });

    // ======================================================
    // MENU CONTROL
    // ======================================================

    function openMenu() {
        menuOverlay.classList.add("active");
        document.body.classList.add("menu-open");

        // reset drag transform
        menuOverlay.style.transform = "";
    }

    function closeMenu() {
        menuOverlay.classList.remove("active");
        document.body.classList.remove("menu-open");

        // reset drag state
        menuOverlay.style.transform = "";
    }

    function toggleMenu() {
        if (menuOverlay.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // ======================================================
    // TOGGLE BUTTON (SPIRAL)
    // ======================================================

    menuToggle?.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // ======================================================
    // CLICK ANYWHERE OUTSIDE MENU (INCLUDING HERO)
    // ======================================================

    document.addEventListener("click", (e) => {

        const isOpen = menuOverlay.classList.contains("active");

        if (!isOpen) return;

        const clickedInsideMenu = menuOverlay.contains(e.target);
        const clickedToggle = menuToggle.contains(e.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }

    });

    // ======================================================
    // ESC KEY CLOSE
    // ======================================================

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMenu();
        }
    });

    // ======================================================
    // DRAG TO CLOSE (BOTTOM SHEET)
    // ======================================================

    let startY = 0;
    let currentY = 0;
    let isDragging = false;

    menuOverlay.addEventListener("touchstart", (e) => {

        if (!menuOverlay.classList.contains("active")) return;

        startY = e.touches[0].clientY;
        isDragging = true;

        menuOverlay.style.transition = "none";
    });

    menuOverlay.addEventListener("touchmove", (e) => {

        if (!isDragging) return;

        currentY = e.touches[0].clientY;

        const diff = currentY - startY;

        // فقط drag به پایین
        if (diff > 0) {
            menuOverlay.style.transform = `translateY(${diff}px)`;
        }

    });

    menuOverlay.addEventListener("touchend", () => {

        if (!isDragging) return;

        isDragging = false;

        menuOverlay.style.transition = "";

        const diff = currentY - startY;

        // threshold برای بستن
        if (diff > 120) {
            closeMenu();
        } else {
            menuOverlay.style.transform = "translateY(0)";
        }

    });

});