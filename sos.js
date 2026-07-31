// ========================================
// SafePath - SOS System
// ========================================

// SOS Elements

const sosButton =
document.querySelector("#sosButton");

const progressBar =
document.querySelector("#progressBar");

let holdTime = 0;
let sosInterval = null;


// ========================================
// Start Hold
// ========================================

function startSOS() {

    holdTime = 0;

    progressBar.style.width = "0%";

    sosInterval = setInterval(() => {

        holdTime += 100;

        let percent = (holdTime / 3000) * 100;

        progressBar.style.width = percent + "%";

        if (holdTime >= 3000) {

            clearInterval(sosInterval);

            triggerSOS();

        }

    }, 100);

}


// ========================================
// Cancel Hold
// ========================================

function cancelSOS() {

    clearInterval(sosInterval);

    holdTime = 0;

    progressBar.style.width = "0%";

}


// ========================================
// Trigger SOS
// ========================================

function triggerSOS() {

    progressBar.style.width = "100%";

    alert("🚨 SOS Alert Sent Successfully!");

    setTimeout(() => {

        progressBar.style.width = "0%";

    }, 1500);

}


// ========================================
// Mouse Events
// ========================================

sosButton.addEventListener("mousedown", startSOS);

sosButton.addEventListener("mouseup", cancelSOS);

sosButton.addEventListener("mouseleave", cancelSOS);


// ========================================
// Mobile Touch Events
// ========================================

sosButton.addEventListener("touchstart", startSOS);

sosButton.addEventListener("touchend", cancelSOS);