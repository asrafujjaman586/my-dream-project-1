// ========================================
// SafePath - Notification System
// ========================================

// Notification Elements

const notificationBtn =
document.querySelector(".notification-btn");

const notificationPanel =
document.querySelector("#notificationPanel");


// Open / Close Notification Panel

notificationBtn.addEventListener("click", () => {

    notificationPanel.classList.toggle("show");

});


// Close when clicking outside

document.addEventListener("click", (e) => {

    if (

        !notificationBtn.contains(e.target) &&

        !notificationPanel.contains(e.target)

    ) {

        notificationPanel.classList.remove("show");

    }

});


// ========================================
// Add New Notification
// ========================================

function addNotification(title, message) {

    const notificationList =
    document.querySelector(".notification-list");

    if (!notificationList) return;

    const item =
    document.createElement("div");

    item.className =
    "notification-item";

    item.innerHTML = `

        <h4>${title}</h4>

        <p>${message}</p>

        <span>Just now</span>

    `;

    notificationList.prepend(item);

}


// ========================================
// Demo Notification
// ========================================

// পরে এটা Remove করে দিবো

// addNotification(
//     "SafePath",
//     "Welcome to SafePath 🚀"
// );