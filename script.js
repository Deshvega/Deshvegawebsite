/* =========================
   OPEN MODAL
========================= */
const submitBtn = document.querySelector("#internshipForm button[type='submit']");
function openInternshipForm(){

    document
    .getElementById("internshipModal")
    .classList
    .add("active");
}

/* =========================
   CLOSE MODAL
========================= */

function closeInternshipForm(){

    document
    .getElementById("internshipModal")
    .classList
    .remove("active");
}

/* =========================
   FORM SUBMIT
========================= */

const form =
document.getElementById(
    "internshipForm"
);

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    // 🚫 PREVENT MULTIPLE CLICKS
    submitBtn.disabled = true;
    submitBtn.innerText = "Submitting...";

    try {
        const fileInput = document.getElementById("resume");
        const file = fileInput.files[0];

        const reader = new FileReader();

        reader.onload = async function () {

            const base64File = reader.result.split(",")[1];

            const formData = new FormData();

            formData.append("name", document.getElementById("name").value);
            formData.append("email", document.getElementById("email").value);
            formData.append("college", document.getElementById("college").value);
            formData.append("message", document.getElementById("message").value);
            formData.append("resume", base64File);

            await fetch("https://script.google.com/macros/s/AKfycbyrHaZifc6XnGBAARREM3lEEDRtVJ6GW04nVc0kHEtQB9cB3-bHfQYHO0GUTSxtQGnb/exec", {
                method: "POST",
                body: formData
            });

            alert("Application Submitted Successfully!");
            form.reset();
            closeInternshipForm();
        };

        reader.readAsDataURL(file);

    } catch (error) {
        console.error(error);
        alert("Submission Failed!");

    } finally {
        // 🔄 Re-enable button (optional after delay)
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerText = "Submit Application";
        }, 3000);
    }
});


const navbar =
document.querySelector(
    ".custom-navbar"
);

window.addEventListener(
    "scroll",
    () => {

        if(window.scrollY > 40){

            navbar.classList.add(
                "scrolled"
            );
        }

        else{

            navbar.classList.remove(
                "scrolled"
            );
        }
    }
);
/* =========================
   VISION MODAL
========================= */

function openVisionModal(){

    document
    .getElementById("visionModal")
    .classList
    .add("active");
}

function closeVisionModal(){

    document
    .getElementById("visionModal")
    .classList
    .remove("active");
}
/* =========================
   AUTO CLOSE MOBILE NAVBAR
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.getElementById("navbarNav");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992 && navbarCollapse.classList.contains("show")) {

                const collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
                collapse.hide();

            }

        });

    });

});

/* ==========================================
   CLAPK 3D SERVICE ORBIT ANIMATION
========================================== */

(function () {

    function initClapkOrbit() {

        const orbit = document.querySelector(
            ".clapk-service-orbit"
        );

        if (!orbit) return;

        const cards = orbit.querySelectorAll(
            ".clapk-orbit-card"
        );

        if (!cards.length) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const duration = 15000;

        function animate(time) {

            if (
                !reducedMotion.matches &&
                orbit.offsetWidth > 0
            ) {

                const radiusX = Math.min(
                    120,
                    orbit.offsetWidth * 0.40
                );

                const radiusY = 48;

                cards.forEach((card, index) => {

                    const angle =
                        (time / duration) * Math.PI * 2 +
                        (index / cards.length) * Math.PI * 2;

                    const depth = Math.sin(angle);

                    const x = Math.cos(angle) * radiusX;

                    const y =
                        depth * radiusY - x * 0.22;

                    const scale =
                        0.83 + depth * 0.17;

                    card.style.transform = `
                        translate(-50%, -50%)
                        translate(${x}px, ${y}px)
                        scale(${scale})
                    `;

                    /* Front and back movement */

                    card.style.zIndex =
                        depth > 0 ? 20 : 2;

                    /* Depth-based visibility */

                    card.style.opacity =
                        0.78 + (depth + 1) * 0.11;

                });

            }

            requestAnimationFrame(animate);

        }

        requestAnimationFrame(animate);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initClapkOrbit
        );

    } else {

        initClapkOrbit();

    }

})();