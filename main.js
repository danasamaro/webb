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



/*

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
*/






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





///////////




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


