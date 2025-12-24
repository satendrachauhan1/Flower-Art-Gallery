let cart = [];
let total = 0;

function addToCart(item, price) {
    cart.push({ item, price });
    total += price;
    alert(item + " added to cart");
}
function showCart() {
    const cartBox = document.getElementById("cartBox");
    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>Your cart is empty</li>";
        totalPrice.innerText = "";
    } else {
        cart.forEach(product => {
            const li = document.createElement("li");
            li.innerText = product.item + " - ₹" + product.price;
            cartItems.appendChild(li);
        });
        totalPrice.innerText = "Total Amount: ₹" + total;
    }

    cartBox.style.display = "block";
}
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "✅ Order Placed Successfully!\n\n" +
        "Total Items: " + cart.length + "\n" +
        "Total Amount: ₹" + total + "\n\n" +
        "(Frontend Demo Only)"
    );

    cart = [];
    total = 0;
    document.getElementById("cartBox").style.display = "none";
}

function searchBrand() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.getElementsByClassName("brand-card");

    for (let card of cards) {
        const name = card.getElementsByTagName("h3")[0].innerText.toLowerCase();
        card.style.display = name.includes(input) ? "block" : "none";
    }
}
