// SwiftDrop Delivery JavaScript

// Save customer account
const accountForm = document.getElementById("accountForm");

accountForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customer = {
        name: document.getElementById("accountName").value.trim(),
        phone: document.getElementById("accountPhone").value.trim()
    };

    localStorage.setItem("swiftCustomer", JSON.stringify(customer));

    document.getElementById("accountMessage").textContent =
        "Your customer profile has been saved successfully!";

    displayDashboard();
});


// Submit delivery order
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const order = {
        id: "SD" + Date.now().toString().slice(-8),
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        service: document.getElementById("serviceType").value,
        pickup: document.getElementById("pickup").value.trim(),
        destination: document.getElementById("destination").value.trim(),
        details: document.getElementById("orderDetails").value.trim(),
        status: "Pending"
    };

    let orders = JSON.parse(
        localStorage.getItem("swiftOrders") || "[]"
    );

    orders.push(order);

    localStorage.setItem("swiftOrders", JSON.stringify(orders));

    document.getElementById("orderMessage").textContent =
        "Your order was saved! Order ID: " + order.id;

    orderForm.reset();

    displayDashboard();
});


// WhatsApp ordering
document.getElementById("whatsappBtn").addEventListener("click", function() {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("serviceType").value;
    const pickup = document.getElementById("pickup").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const details = document.getElementById("orderDetails").value.trim();

    if (!name || !phone || !service || !pickup ||
        !destination || !details) {

        alert("Please complete the delivery form first.");
        return;
    }

    const companyNumber = "233XXXXXXXXX";

    const message =
        "Hello SwiftDrop Delivery!\n\n" +
        "I want to place a delivery order.\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Pickup: " + pickup + "\n" +
        "Destination: " + destination + "\n" +
        "Details: " + details;

    const whatsappURL =
        "https://wa.me/" + companyNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});


// Display customer dashboard
function displayDashboard() {

    const customer = JSON.parse(
        localStorage.getItem("swiftCustomer") || "null"
    );

    const orders = JSON.parse(
        localStorage.getItem("swiftOrders") || "[]"
    );

    const customerInfo = document.getElementById("customerInfo");
    const ordersList = document.getElementById("ordersList");

    customerInfo.replaceChildren();
    ordersList.replaceChildren();

    if (customer) {
        const heading = document.createElement("h3");
        heading.textContent = "Welcome, " + customer.name;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + customer.phone;

        customerInfo.append(heading, phone);
    } else {
        customerInfo.textContent =
            "Please save your customer account first.";
    }

    if (orders.length === 0) {
        ordersList.textContent = "No orders to display yet.";
        return;
    }

    orders.forEach(function(order) {

        const card = document.createElement("div");
        card.className = "order-card";

        const title = document.createElement("h3");
        title.textContent = "Order ID: " + order.id;

        const service = document.createElement("p");
        service.textContent = "Service: " + order.service;

        const pickup = document.createElement("p");
        pickup.textContent = "Pickup: " + order.pickup;

        const destination = document.createElement("p");
        destination.textContent = "Destination: " + order.destination;

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;

        card.append(title, service, pickup, destination, status);
        ordersList.appendChild(card);
    });
}


// Load dashboard when website opens
displayDashboard();
