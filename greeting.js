// ========================================
// SafePath - Greeting
// ========================================

const greeting = document.querySelector("#greeting");

function updateGreeting() {

    const hour = new Date().getHours();

    if (hour < 12) {

        greeting.innerHTML = "👋 Good Morning";

    }

    else if (hour < 18) {

        greeting.innerHTML = "☀️ Good Afternoon";

    }

    else {

        greeting.innerHTML = "🌙 Good Evening";

    }

}

updateGreeting();