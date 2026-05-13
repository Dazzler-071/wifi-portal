const cards = document.querySelectorAll(".card");

const modal = document.getElementById("modal");

const closeBtn = document.getElementById("closeBtn");

const packageTitle =
    document.getElementById("packageTitle");

const paymentForm =
    document.getElementById("paymentForm");

const statusText =
    document.getElementById("status");

/* OPEN MODAL */

cards.forEach(card => {

    card.addEventListener("click", () => {

        modal.style.display = "flex";

        packageTitle.textContent =
            card.dataset.package;

    });

});

/* CLOSE MODAL */

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

/* PAYMENT */

paymentForm.addEventListener("submit", (e) => {

    e.preventDefault();

    statusText.style.color = "white";

    statusText.textContent =
        "Sending STK Push...";

    /* Simulate payment */

    setTimeout(() => {

        statusText.style.color =
            "lightgreen";

        statusText.textContent =
            "Payment Successful ✓";

        setTimeout(() => {

            window.location.href =
                "connected.html";

        }, 2000);

    }, 3000);

});