let currentIndex = 0;
const images = document.querySelectorAll('.slider img');
setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    document.querySelector('.slider').style.transform = `translateX(-${currentIndex * 100}%)`;
}, 3000);



const plusBtn1 = document.getElementById('plusBtn1');
const infoBox1 = document.getElementById('infoBox1');

plusBtn1.onclick = () => {
    plusBtn1.classList.toggle('active');
    infoBox1.classList.toggle('show');
};





// فتح نافذة تسجيل الدخول عند الضغط على الأيقونة
document.getElementById("openSignup").addEventListener("click", function () {
    document.getElementById("signupModal").style.display = "none";  // إخفاء نافذة التسجيل
    document.getElementById("signinModal").style.display = "block"; // عرض نافذة تسجيل الدخول
});

// إغلاق نافذة تسجيل الدخول عند الضغط على زر الإغلاق
document.getElementById("closeSignin").addEventListener("click", function () {
    document.getElementById("signinModal").style.display = "none";
});

// إغلاق نافذة التسجيل عند الضغط على زر الإغلاق
document.getElementById("closeSignup").addEventListener("click", function () {
    document.getElementById("signupModal").style.display = "none";
});

// التبديل إلى نافذة التسجيل عند الضغط على "Sign up"
document.getElementById("toSignup").addEventListener("click", function (e) {
    e.preventDefault(); // منع التحميل
    document.getElementById("signinModal").style.display = "none";  // إخفاء نافذة تسجيل الدخول
    document.getElementById("signupModal").style.display = "block"; // عرض نافذة التسجيل
});

// التبديل إلى نافذة تسجيل الدخول عند الضغط على "Sign in"
document.getElementById("toSignin").addEventListener("click", function (e) {
    e.preventDefault(); // منع التحميل
    document.getElementById("signupModal").style.display = "none";  // إخفاء نافذة التسجيل
    document.getElementById("signinModal").style.display = "block"; // عرض نافذة تسجيل الدخول
});

// إغلاق النوافذ إذا ضغطت خارج المحتوى
window.addEventListener("click", function (event) {
    const signinModal = document.getElementById("signinModal");
    const signupModal = document.getElementById("signupModal");

    if (event.target === signinModal) signinModal.style.display = "none";
    if (event.target === signupModal) signupModal.style.display = "none";
});

// عرض/إخفاء كلمة المرور
document.querySelectorAll(".toggle-password").forEach(icon => {
    icon.addEventListener("click", function () {
        const input = this.previousElementSibling;
        input.type = input.type === "password" ? "text" : "password";
    });
});



//
document.getElementById("signinSubmit").addEventListener("click", function () {
    const email = document.getElementById("signinEmail").value.trim();
    const password = document.getElementById("signinPassword").value;

    // تحقق من المدخلات
    if (email === "admin" && password === "12345") {
        // تحويل المستخدم إلى صفحة المدير
        window.location.href = "admin.html";
    } else {
        alert("Incorrect email or password.");
    }
});






//cart

const cartBtn = document.getElementById("cartToggleBtn");
const cartPanel = document.getElementById("cartPanel");
const cartClose = document.getElementById("cartPanelClose");

cartBtn.addEventListener("click", function () {
    cartPanel.style.display = "block";
});

cartClose.addEventListener("click", function () {
    cartPanel.style.display = "none";
});

window.addEventListener("click", function (e) {
    if (e.target === cartPanel) {
        cartPanel.style.display = "none";
    }
});

//liked
document.addEventListener("DOMContentLoaded", function () {
    const likedBtn = document.getElementById("likedToggleBtn");
    const likedPanel = document.getElementById("likedPanel");
    const likedClose = document.getElementById("likedPanelClose");

    likedBtn.addEventListener("click", function () {
        likedPanel.style.display = "block";
    });

    likedClose.addEventListener("click", function () {
        likedPanel.style.display = "none";
    });

    window.addEventListener("click", function (event) {
        if (event.target === likedPanel) {
            likedPanel.style.display = "none";
        }
    });
});


//search

document.getElementById("search-icon").addEventListener("click", function () {
    document.getElementById("search-bar").classList.remove("hidden");
});

document.getElementById("close-search").addEventListener("click", function () {
    document.getElementById("search-bar").classList.add("hidden");
});

//show pro


    function showDetails(imgSrc, price, name, description) {
    localStorage.setItem("selectedImage", imgSrc);
    localStorage.setItem("selectedPrice", price);
    localStorage.setItem("selectedName", name);
    localStorage.setItem("selectedDescription", description);
    window.location.href = "bigPicc.html";
}




//search
document.addEventListener("DOMContentLoaded", () => {
    const products = [
        "Twilight Shine Ring",
        "Golden Loop Hoops",
        "Minimal Charm Bracelet",
        "Diamond Charm Necklace",
        "Classic Pearl Drops",
        "Minimalist Silver Necklace",
        "Diamond Halo Ring",
        "Royal Elegance Ring",
        "Golden Link Bracelet",
        "Crystal Bloom Studs",
        "Crystal Charm Ring",
        "Rose Petal Earrings",
        "Elegant Pearl Necklace",
        "Silver Twist Bracelet",
        "Elegance Tear Earrings",
        "Moonlight Spark Ring",
        "Shimmer Studs",
        "Classic Gold Necklace",
        "Golden Crown Ring",
        "Beaded Boho Bracelet"
    ];

    const productsData = {
        "Twilight Shine Ring": {
            price: "49.99$",
            image: "images/ring6.webp",
            hoverImage: "images/ring66.webp",
            description: "A romantic ring with twilight-inspired tones and shimmering detail."
        },
        "Golden Loop Hoops": {
            price: "49.99$",
            image: "images/ear4.webp",
            hoverImage: "images/ear44.webp",
            description: "Classic golden hoops that match any outfit, day or night."
        },
        "Minimal Charm Bracelet": {
            price: "34.99$",
            image: "images/b4.webp",
            hoverImage: "images/b44.webp",
            description: "A simple bracelet with subtle charm elements for daily wear."
        },
        "Diamond Charm Necklace": {
            price: "49.99$",
            image: "images/ne3.jpg",
            description: "Dainty necklace with a diamond charm for a soft luxurious glow."
        },
        "Classic Pearl Drops": {
            price: "49.99$",
            image: "images/ear2.webp",
            hoverImage: "images/ear22.webp",
            description: "Timeless pearl earrings for refined, everyday elegance."
        },
        "Minimalist Silver Necklace": {
            price: "49.99$",
            image: "images/ne4.webp",
            description: "Clean and modern silver necklace with minimalist appeal."
        },
        "Diamond Halo Ring": {
            price: "150.99$",
            image: "images/ring5.webp",
            hoverImage: "images/ring55.webp",
            description: "A luxurious ring featuring a halo of diamonds for timeless beauty."
        },
        "Royal Elegance Ring": {
            price: "59.99$",
            image: "images/ring1.webp",
            hoverImage: "images/ring11.webp",
            description: "An elegant gold ring with a royal touch, perfect for formal events."
        },
        "Golden Link Bracelet": {
            price: "39.99$",
            image: "images/b3.webp",
            hoverImage: "images/b33.webp",
            description: "Elegant gold links that add shine and sophistication to any outfit."
        },
        "Crystal Bloom Studs": {
            price: "49.99$",
            image: "images/ear6.webp",
            hoverImage: "images/ear66.webp",
            description: "Flower-shaped studs with crystal details for a delicate sparkle."
        },
        "Crystal Charm Ring": {
            price: "49.99$",
            image: "images/ring333.webp",
            hoverImage: "images/ring33.webp",
            description: "A delicate ring adorned with crystal charm for a subtle sparkle."
        },
        "Rose Petal Earrings": {
            price: "49.99$",
            image: "images/ear1.webp",
            hoverImage: "images/ear11.webp",
            description: "Elegant petal-shaped earrings that bring floral grace to your look."
        },
        "Elegant Pearl Necklace": {
            price: "49.99$",
            image: "images/ne1.webp",
            description: "A refined pearl necklace for a timeless and graceful appearance."
        },
        "Silver Twist Bracelet": {
            price: "44.99$",
            image: "images/b2.webp",
            hoverImage: "images/b22.webp",
            description: "Twisted silver strands offering a sleek modern style."
        },
        "Elegance Tear Earrings": {
            price: "49.99$",
            image: "images/ear5.webp",
            hoverImage: "images/ear55.webp",
            description: "Drop earrings with a soft teardrop design for graceful movement."
        },
        "Moonlight Spark Ring": {
            price: "49.99$",
            image: "images/ring2.webp",
            hoverImage: "images/img.png",
            description: "A shiny silver ring that sparkles like moonlight, simple yet classy."
        },
        "Shimmer Studs": {
            price: "49.99$",
            image: "images/ear3.webp",
            hoverImage: "images/ear33.webp",
            description: "Small sparkling studs that light up your ears with every turn."
        },
        "Classic Gold Necklace": {
            price: "49.99$",
            image: "images/ne2.webp",
            description: "Sleek gold necklace perfect for formal or casual wear."
        },
        "Golden Crown Ring": {
            price: "100.99$",
            image: "images/ring4.webp",
            hoverImage: "images/ring44.webp",
            description: "A bold statement ring with a regal design, ideal for special nights."
        },
        "Beaded Boho Bracelet": {
            price: "29.99$",
            image: "images/bra1.webp",
            hoverImage: "images/bra11.webp",
            description: "Colorful beads and boho patterns perfect for casual looks."
        }
    };


    const searchBar = document.getElementById("search-bar");
    const searchInput = searchBar.querySelector(".search-input"); // ✅ هذا السطر هو تعريف searchInput
    const suggestionsBox = document.getElementById("suggestions");
    const closeBtn = document.getElementById("close-search");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();
        suggestionsBox.innerHTML = "";

        if (!query) {
            suggestionsBox.style.display = "none";
            return;
        }

        const filtered = products.filter(name => name.toLowerCase().includes(query));

        if (filtered.length) {
            filtered.forEach(name => {
                const div = document.createElement("div");
                div.textContent = name;
                div.style.padding = "10px";
                div.style.cursor = "pointer";

                div.addEventListener("click", () => {
                    const data = productsData[name];
                    if (data) {
                        localStorage.setItem("selectedName", name);
                        localStorage.setItem("selectedPrice", data.price);
                        localStorage.setItem("selectedImage", data.image);
                        localStorage.setItem("selectedDescription", data.description);
                        window.location.href = "bigPicc.html";
                    } else {
                        alert("No data found for this product.");
                    }
                });

                div.addEventListener("mouseover", () => {
                    div.style.backgroundColor = "#eee";
                });

                div.addEventListener("mouseout", () => {
                    div.style.backgroundColor = "white";
                });

                suggestionsBox.appendChild(div);
            });
            suggestionsBox.style.display = "block";
        } else {
            suggestionsBox.style.display = "none";
        }
    });

    closeBtn.addEventListener("click", () => {
        searchBar.classList.add("hidden");
        suggestionsBox.style.display = "none";
        searchInput.value = "";
    });
});



///

function loadCartItem() {
    const container = document.getElementById("cartItemsContainer");
    const emptyMessage = document.getElementById("emptyCartMessage");

    const cartData = localStorage.getItem("cartItem");
    if (cartData) {
        const { name, price, qty, image } = JSON.parse(cartData);
        container.innerHTML = `
            <div class="cart-item-box">
                <img src="${image}" alt="${name}" class="cart-item-image">
                <div class="cart-item-details">
                    <p class="cart-item-name">${name}</p>
                    <p class="cart-item-qty">Quantity: ${qty}</p>
                    <p class="cart-item-price">Price: $${price}</p>
                </div>
            </div>
        `;
        emptyMessage.style.display = "none";
    } else {
        container.innerHTML = "";
        emptyMessage.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const cartBtn = document.getElementById("cartToggleBtn");
    const cartPanel = document.getElementById("cartPanel");

    if (cartBtn && cartPanel) {
        cartBtn.addEventListener("click", function () {
            cartPanel.style.display = "block";
            loadCartItem();
        });
    }
});





function loadCartItem() {
    const container = document.getElementById("cartItemsContainer");
    const emptyMessage = document.getElementById("emptyCartMessage");

    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    if (cartItems.length === 0) {
        container.innerHTML = "";
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";
    container.innerHTML = "";

    cartItems.forEach((item, index) => {
        const itemBox = document.createElement("div");
        itemBox.classList.add("cart-item-box");

        itemBox.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <p class="cart-item-name">${item.name}</p>
                <p class="cart-item-qty">Quantity: ${item.qty}</p>
                <p class="cart-item-price">Price: $${item.price}</p>
                <button class="remove-btn" data-index="${index}">Remove</button>
            </div>
        `;

        container.appendChild(itemBox);
    });

    // تفعيل أزرار الحذف
    document.querySelectorAll(".remove-btn").forEach(button => {
        button.addEventListener("click", function () {
            const index = this.getAttribute("data-index");
            cartItems.splice(index, 1); // حذف العنصر من المصفوفة
            localStorage.setItem("cartItems", JSON.stringify(cartItems));
            loadCartItem(); // إعادة تحميل السلة
        });
    });
}
//liked


// فتح وإغلاق لوحة المفضلة
document.getElementById("likedToggleBtn").addEventListener("click", function () {
    document.getElementById("likedPanel").style.display = "block";
    loadLikedItems();
});
document.getElementById("likedPanelClose").addEventListener("click", function () {
    document.getElementById("likedPanel").style.display = "none";
});

// تحميل وعرض عناصر المفضلة من localStorage
function loadLikedItems() {
    const container = document.getElementById("likedItemsContainer");
    const emptyMessage = document.getElementById("emptyLikedMessage");

    let likedItems = JSON.parse(localStorage.getItem("likedItems")) || [];

    if (likedItems.length === 0) {
        container.innerHTML = "";
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";
    container.innerHTML = "";

    likedItems.forEach((item, index) => {
        const itemBox = document.createElement("div");
        itemBox.classList.add("cart-item-box");
        itemBox.style.display = "flex";
        itemBox.style.alignItems = "center";
        itemBox.style.marginBottom = "15px";

        itemBox.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width:60px; height:60px; object-fit:cover; margin-right:15px; border-radius:5px;">
            <div style="flex:1;">
                <p style="margin:0; font-weight:bold;">${item.name}</p>
            </div>
            <button class="remove-btn" data-index="${index}" style="color:#e74c3c; border:none; padding:6px 10px; border-radius:4px; cursor:pointer;">Remove</button>
        `;

        container.appendChild(itemBox);
    });

    // تفعيل أزرار الحذف
    document.querySelectorAll(".remove-btn").forEach(button =>  {
        button.addEventListener("click", function () {
            const index = this.getAttribute("data-index");
            likedItems.splice(index, 1);
            localStorage.setItem("likedItems", JSON.stringify(likedItems));
            loadLikedItems();
        });
    });
}

// يجب أن تستدعيها عند الضغط على أيقونة القلب للمنتج
function addToLiked() {
    const name = document.getElementById("productName").innerText;
    const image = document.getElementById("productImage").src;

    let likedItems = JSON.parse(localStorage.getItem("likedItems")) || [];

    if (!likedItems.some(item => item.name === name)) {
        likedItems.push({ name, image });
        localStorage.setItem("likedItems", JSON.stringify(likedItems));
        alert("Added to wishlist!");
    } else {
        alert("This item is already in your wishlist.");
    }
}



//price filtering
function filterByPrice() {
    const minInput = document.getElementById("minPriceInput").value;
    const maxInput = document.getElementById("maxPriceInput").value;

    const min = minInput ? parseFloat(minInput) : 0;
    const max = maxInput ? parseFloat(maxInput) : Infinity;

    const products = document.querySelectorAll(".product");

    products.forEach(product => {
        const priceText = product.querySelector("p").innerText.trim(); // e.g., "49.99$"
        const numericPrice = parseFloat(priceText.replace(/[^\d.]/g, "")); // remove "$"

        if (numericPrice >= min && numericPrice <= max) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}



//picture search




    const productsData = [
    { name: "Twilight Shine Ring", img: "ring6", price: "49.99$" },
    { name: "Golden Loop Hoops", img: "ear4", price: "49.99$" },
    { name: "Minimal Charm Bracelet", img: "b4", price: "34.99$" },
    { name: "Diamond Charm Necklace", img: "ne3", price: "49.99$" },
    { name: "Classic Pearl Drops", img: "ear2", price: "49.99$" },
    { name: "Minimalist Silver Necklace", img: "ne4", price: "49.99$" },
    { name: "Diamond Halo Ring", img: "ring5", price: "150.99$" },
    { name: "Royal Elegance Ring", img: "ring1", price: "59.99$" },
    { name: "Golden Link Bracelet", img: "b3", price: "39.99$" },
    { name: "Crystal Bloom Studs", img: "ear6", price: "49.99$" },
    { name: "Crystal Charm Ring", img: "ring333", price: "49.99$" },
    { name: "Rose Petal Earrings", img: "ear1", price: "49.99$" },
    { name: "Elegant Pearl Necklace", img: "ne1", price: "49.99$" },
    { name: "Silver Twist Bracelet", img: "b2", price: "44.99$" },
    { name: "Elegance Tear Earrings", img: "ear5", price: "49.99$" },
    { name: "Moonlight Spark Ring", img: "ring2", price: "49.99$" },
    { name: "Shimmer Studs", img: "ear3", price: "49.99$" },
    { name: "Classic Gold Necklace", img: "ne2", price: "49.99$" },
    { name: "Golden Crown Ring", img: "ring4", price: "100.99$" },
    { name: "Beaded Boho Bracelet", img: "bra1", price: "29.99$" },
    ];

    document.getElementById("imageInput").addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (!file) return;

    // عرض الصورة
    const reader = new FileReader();
    reader.onload = function(event) {
    const preview = document.getElementById("preview");
    preview.src = event.target.result;
    preview.style.display = "block";
};
    reader.readAsDataURL(file);

    // اسم الصورة
    const fileName = file.name.toLowerCase();

    // البحث عن المطابقة في اسم الصورة
    const match = productsData.find(product => fileName.includes(product.img));

    const resultsDiv = document.getElementById("searchResults");
    if (match) {
    resultsDiv.innerHTML = `
        <h4>We found it!</h4>
        <div style="border:1px solid #ccc; padding:10px; border-radius:8px;">
          <strong>${match.name}</strong><br>
          Price: ${match.price}<br>
          <img src="images/${match.img}.webp" style="width:100px; margin-top:5px;">
        </div>
      `;
} else {
    resultsDiv.innerHTML = "<p>We didn't find this item</p>";
}
});

    const imageInput = document.getElementById("imageInput");
    const preview = document.getElementById("preview");

    imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];
    if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
    preview.src = e.target.result;
    preview.style.display = "block";
};
    reader.readAsDataURL(file);
} else {
    preview.style.display = "none";
}
});





let matchedProduct = null;

document.getElementById("imageInput").addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        const preview = document.getElementById("preview");
        preview.src = event.target.result;
        preview.style.display = "block";
    };
    reader.readAsDataURL(file);

    const fileName = file.name.toLowerCase();
    const match = productsData.find(product => fileName.includes(product.img));
    matchedProduct = match; // نحفظه للاستخدام في showDetails

    const resultsDiv = document.getElementById("searchResults");
    if (match) {
        resultsDiv.innerHTML = `
            <h4>We found it!</h4>
            <div style="border:1px solid #ccc; padding:10px; border-radius:8px;">
              <strong>${match.name}</strong><br>
              Price: ${match.price}<br>
              <img src="images/${match.img}.webp" style="width:100px; margin-top:5px;">
            </div>
        `;
    } else {
        resultsDiv.innerHTML = "<p>We didn't find this item</p>";
    }
});
function ShowDetails() {
    if (matchedProduct) {
        localStorage.setItem("selectedName", matchedProduct.name);
        localStorage.setItem("selectedPrice", matchedProduct.price);
        localStorage.setItem("selectedImage", `images/${matchedProduct.img}.webp`);
        localStorage.setItem("selectedDescription", "This is a beautiful and elegant piece."); // أو وصف حقيقي لو متاح
        window.location.href = "bigPicc.html";
    } else {
        alert("Please select a valid item first.");
    }
}


