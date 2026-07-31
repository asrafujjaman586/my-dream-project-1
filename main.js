// =========================
// SafePath Landing Page
// =========================

// Start Trial Button

const startTrialBtn = document.querySelector("#startTrialBtn");

if (startTrialBtn) {

    startTrialBtn.addEventListener("click", function () {

        const signupSection = document.querySelector("#signup");

        if (signupSection) {

            signupSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}


// Trial Button

const trialBtn = document.querySelector("#trialBtn");

if (trialBtn) {

    trialBtn.addEventListener("click", function () {

        const trialMessage = document.querySelector("#trialMessage");

        if (trialMessage) {

            trialMessage.textContent =
                "🎉 আপনার 30 দিনের Free Trial শুরু করার জন্য প্রস্তুত!";

        }

    });

}
/*
========================================
SafePath GPS Tracking System
Version : 1.0
Module  : Main Controller
Author  : Asrafuj Jaman Saimon
========================================
*/

"use strict";

// ========================================
// SafePath App
// ========================================

const SafePath = {

    version: "1.0",

    appName: "SafePath",

    initialized: false,

    init() {

        console.log("==================================");
        console.log("🛡️ SafePath Started");
        console.log("Version :", this.version);
        console.log("==================================");

        this.initialized = true;

        this.startModules();

    },

    startModules() {

        console.log("✅ Greeting Module Ready");

        console.log("✅ GPS Module Ready");

        console.log("✅ Notification Module Ready");

        console.log("✅ Profile Module Ready");

        console.log("✅ SOS Module Ready");

    }

};

// ========================================
// App Start
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    SafePath.init();

});