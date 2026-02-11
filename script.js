let aside = document.body.querySelector("aside");
let hamburgerIcon = document.querySelector(".hamburger-icon");
let rotateburger = document.querySelector(".rotateburger");
let productlist = document.querySelector(".product-list");

hamburgerIcon.addEventListener("click", () => {
    aside.classList.toggle("show");
    if (aside.classList.contains("show")) {
        rotateburger.style.rotate = "90deg";
        productlist.style.transform = "translateX(0)"
    } else {
        rotateburger.style.rotate = "0deg";
        productlist.style.transform = "translateX(-120%)";
    }
})

// Logic for scrollbar

document.querySelector(".keyboard").addEventListener("click", function () {
    document.querySelector(".middlepart").scrollIntoView({
        behavior: "smooth"
    });
    // close sidebar
    aside.classList.remove("show");
    rotateburger.style.rotate = "0deg";
    productlist.style.transform = "translateX(-120%)";
});

// Click "Products"
document.querySelector(".mouse").addEventListener("click", function () {
    document.querySelector(".product-section").scrollIntoView({
        behavior: "smooth"
    });
    aside.classList.remove("show");
    rotateburger.style.rotate = "0deg";
    productlist.style.transform = "translateX(-120%)";
});

// Click "Contact"
document.querySelector(".monitor").addEventListener("click", function () {
    document.querySelector(".contact-container").scrollIntoView({
        behavior: "smooth"
    });
    aside.classList.remove("show");
    rotateburger.style.rotate = "0deg";
    productlist.style.transform = "translateX(-120%)";
});

// Logic for inspect into product detail container


// 1. Store all product data in an array
const products = [
    { name: "StrafeX MK88 RGB", price: "$200", img: "assets/keyboard3.png" },
    { name: "CrimsonCore K7 Mecha", price: "$150", img: "assets/keyboard2.png" },
    { name: "Vortex Phantom Pro", price: "$180", img: "assets/keyboard1.png" },
    { name: "ShadowClick V9", price: "$150", img: "assets/mouse1.png" },
    { name: "RaptorGlide 3000", price: "$180", img: "assets/mouse2.png" },
    { name: "VenomPulse G1", price: "$200", img: "assets/mouse3.png" },
    { name: "NovaScreen VX27 (Standard)", price: "$500", img: "assets/monitor1.png" },
    { name: "UltraSight Arc 49\" (Ultrawide)", price: "$800", img: "assets/monitor2.png" }
];

const inspectButtons = document.querySelectorAll(".inspect-container button");
const detailImage = document.querySelector(".product-image-container img");
const detailContainer = document.querySelector(".details-of-product");
const checklist = document.querySelector(".product-checklist");

// Function to create and store cart item
function createElementsInsideDOM(productName, productPrice) {
    const div = document.createElement("div");
    const p = document.createElement("p");
    const x = document.createElement("button");

    div.classList.add("product");
    p.innerText = `${productName} - ${productPrice}`;
    x.innerText = "X";

    let key = `product_${Date.now()}`;
    let value = `${productName} - ${productPrice}`;
    localStorage.setItem(key, value);

    div.appendChild(p);
    div.appendChild(x);
    checklist.appendChild(div);

    x.addEventListener("click", () => {
        localStorage.removeItem(key);
        div.remove();
    });
}

// Inspect buttons
inspectButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        const product = products[index];
        detailImage.src = product.img;
        detailContainer.innerHTML =` 
            <h2>Product Details</h2>
            <p>Name: ${product.name}</p>
            <p>Price: ${product.price}</p>
            <div class="add-button-container">
                <button id="add-to-cart">ADD TO CART</button>
            </div>`
        ;

        const add_to_cart = document.getElementById("add-to-cart");
        add_to_cart.addEventListener("click", () => {
            createElementsInsideDOM(product.name, product.price);
        });
    });
});

// Confirm Order

const confirmOrder = document.getElementById("confirm-order");
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let nicInput = document.getElementById("cnic");

confirmOrder.addEventListener("click", () => {
    const getName = nameInput.value.trim();
    const getEmail = emailInput.value.trim();
    const getNIC = nicInput.value.trim();

    // Only count cart items
    const cartKeys = Object.keys(localStorage).filter(key => key.startsWith("product_"));

    if (cartKeys.length === 0 || getName === "" || getEmail === "" || getNIC === "") {
        alert("Please add items to cart and fill in all personal details before confirming.");
        return;
    }

    // Show confirmation
    alert(`Order confirmed!\n\nName: ${getName}\nEmail: ${getEmail}\nCNIC: ${getNIC}`);

    // Clear cart from localStorage
    cartKeys.forEach(key => localStorage.removeItem(key));

    // Clear cart from DOM
    checklist.innerHTML = "";

    // Clear input fields
    nameInput.value = "";
    emailInput.value = "";
    nicInput.value = "";
});