// =========================
// SafePath Pricing
// =========================

const productPrice = 2499;

let quantity = 1;

const decreaseBtn = document.querySelector("#decreaseBtn");

const increaseBtn = document.querySelector("#increaseBtn");

const quantityElement = document.querySelector("#quantity");

const totalPriceElement = document.querySelector("#totalPrice");

const orderBtn = document.querySelector("#orderBtn");

const orderMessage = document.querySelector("#orderMessage");


function updatePrice() {

    quantityElement.textContent = quantity;

    totalPriceElement.textContent =
        "৳" + (quantity * productPrice);

}


if (increaseBtn) {

    increaseBtn.addEventListener("click", function () {

        quantity++;

        updatePrice();

    });

}


if (decreaseBtn) {

    decreaseBtn.addEventListener("click", function () {

        if (quantity > 1) {

            quantity--;

            updatePrice();

        }

    });

}


if (orderBtn) {

    orderBtn.addEventListener("click", function () {

        orderMessage.textContent =
            "✅ আপনার Order সফলভাবে গ্রহণ করা হয়েছে।";

    });

}

updatePrice();