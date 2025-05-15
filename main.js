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

    const searchBar = document.getElementById("search-bar");
    const searchInput = searchBar.querySelector(".search-input");
    const suggestionsBox = searchBar.querySelector("#suggestions");
    const closeBtn = document.getElementById("close-search");

    // لو حابب تظهر الـ search-bar بطريقة معينة، شيل 'hidden' من الكلاس
    // مثلاً: searchBar.classList.remove('hidden');

    // البحث أثناء الكتابة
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

                    const urlName = encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"));
                    window.location.href = `bigPicc.html?product=${urlName}`;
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

    // زر الإغلاق يخفي الـ search bar
    closeBtn.addEventListener("click", () => {
        searchBar.classList.add("hidden");
        suggestionsBox.style.display = "none";
        searchInput.value = "";
    });

    // لو بدك تعرض الـ search bar من زر، لازم تضيف كود له (مثلاً زر البحث يزيل 'hidden')
});




