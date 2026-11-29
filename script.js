
// BLUVELLE STUDIOS

// Select the Explore Our Collection button
const exploreButton = document.querySelector("button");

// Respond when the button is clicked
exploreButton.addEventListener("click", function() {
    alert("Welcome to Bluvelle Studios! Our beautiful collections are coming soon.");
});

const whatsappNumber = "2348038239213";

// Open the order form with the selected product
function openOrderForm(product) {
    document.getElementById("productName").value = product;

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
}

// Send completed orders to WhatsApp
document.getElementById("orderForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const inputs = this.querySelectorAll("input");
    const name = inputs[0].value;
    const product = inputs[1].value;
    const quantity = inputs[2].value;
    const details = this.querySelector("textarea").value;

    const message = `Hello Bluvelle Studios!

My name is ${name}.

Product: ${product}
Quantity: ${quantity}
Additional details: ${details}

I would like to place an order.`;

    const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(link, "_blank");
});
