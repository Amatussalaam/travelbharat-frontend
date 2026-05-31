function goToAuth(){
    window.location.href = "auth.html";
}

function isLoggedIn(){
    const token = localStorage.getItem("token");
    return !!token; // true if exists
}
function checkLoginAndBook(){

    if(!isLoggedIn()){
        alert("⚠️ Please login first");
        window.location.href = "auth.html";
        return;
    }

    window.location.href = "booking.html"; // your original function
}

function toggleMenu(){
    const menu = document.getElementById("menu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// 🚪 LOGOUT
function logout(){
    localStorage.removeItem("token");
    alert("Logged out");
    window.location.href = "auth.html";
}

// 🗑️ DELETE ACCOUNT
function deleteAccount(){

    const token = localStorage.getItem("token");

    if(!token){
        alert("Login first ❌");
        window.location.href = "auth.html";
        return;
    }

    if(!confirm("Delete your account permanently?")) return;

    fetch("https://travelbharat-backend.onrender.com/delete-account", {
        method: "DELETE",
        headers: {
            Authorization: "Bearer " + token
        }
    })
    .then(res => res.json())
    .then(data => {
           if(!data.success){
        alert("Delete failed ❌");
        return;
    }
        alert(data.message);
        localStorage.removeItem("token");
        window.location.href = "auth.html";
    });
}

// ================= SEARCH =================
// ================= SEARCH =================

const searchInput = document.getElementById("search");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        let value = searchInput.value.toLowerCase();

        let cards = document.querySelectorAll(".card-container a");

        let firstMatch = null;

        cards.forEach(card => {

            let name = card.querySelector(".card").dataset.name;

            if(name.includes(value)){

                card.style.display = "block";

                // SAVE FIRST MATCH
                if(!firstMatch){
                    firstMatch = card;
                }

            }else{
                card.style.display = "none";
            }

        });

        // AUTO SCROLL TO RESULT
        if(firstMatch){

            firstMatch.scrollIntoView({
                behavior:"smooth",
                block:"center"
            });

        }

    });

}

// ================= TEXT ANIMATION =================
const texts = [
    "Explore India 🇮🇳",
    "Discover Beaches 🌊",
    "Visit Mountains 🏔️",
    "Experience Culture 🎭",
    "Travel Smart ✈️"
];

let index = 0;

setInterval(() => {
    let textEl = document.getElementById("changing-text");
    if (textEl) {
        textEl.innerText = texts[index];
        index = (index + 1) % texts.length;
    }
}, 2000);

// ================= SCROLL ANIMATION =================
const cards = document.querySelectorAll(".card");

function showCardsOnScroll() {
    cards.forEach(card => {
        let top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showCardsOnScroll);
showCardsOnScroll();

// ================= DARK MODE =================
const toggleBtn = document.getElementById("darkToggle");

if (toggleBtn) {

    // Load saved mode
    if (localStorage.getItem("mode") === "dark") {
        document.body.classList.add("dark-mode");
        toggleBtn.innerText = "☀️";
    } else {
        toggleBtn.innerText = "🌙";
    }

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            toggleBtn.innerText = "☀️";
            localStorage.setItem("mode", "dark");
        } else {
            toggleBtn.innerText = "🌙";
            localStorage.setItem("mode", "light");
        }
    });
}
// CLOSE MENU WHEN CLICK OUTSIDE
document.addEventListener("click", function(event){

    const menu = document.getElementById("menu");
    const userBtn = document.querySelector(".user-icon");

    // if clicked outside
    if(
        menu &&
        !menu.contains(event.target) &&
        !userBtn.contains(event.target)
    ){
        menu.style.display = "none";
    }

});

// CONTACT FORM BACKEND CONNECTION
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value
        };

        try {
            const res = await fetch("https://travelbharat-backend.onrender.com/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            document.getElementById("responseMsg").innerText = result.message;

            // optional: clear form
            form.reset();

        } catch (error) {
            document.getElementById("responseMsg").innerText = "Error sending message ❌";
        }
    });
}

//Booking sys
function goToBooking(){
    window.location.href = "booking.html";
}
/* ================= FEEDBACK SYSTEM ================= */

let selectedRating = 0;

/* SHOW POPUP */

function showFeedbackPopup(){

    const alreadyShown =
        localStorage.getItem("feedbackShown");

    if(alreadyShown) return;

    setTimeout(()=>{

        document.getElementById(
            "feedbackPopup"
        ).style.display = "flex";

    }, 5000);
}

/* STAR SELECT */

function setRating(rating){

    selectedRating = rating;

    const stars =
        document.querySelectorAll(".stars span");

    stars.forEach((star,index)=>{

        if(index < rating){

            star.classList.add("active");

        }else{

            star.classList.remove("active");
        }
    });
}

/* SUBMIT FEEDBACK */

async function submitFeedback(){

    if(selectedRating === 0){

        alert("Please select rating ⭐");
        return;
    }

    const token =
        localStorage.getItem("token");

    const feedback =
        document.getElementById(
            "feedbackText"
        ).value;

    try{

        const res = await fetch(
            "https://travelbharat-backend.onrender.com/feedback",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",
                    Authorization: token
                },

                body:JSON.stringify({
                    rating:selectedRating,
                    feedback
                })
            }
        );

        const data = await res.json();

        alert("Thank you for feedback ❤️");

        localStorage.setItem(
            "feedbackShown",
            "yes"
        );

        document.getElementById(
            "feedbackPopup"
        ).style.display = "none";

    }catch(err){

        alert("Error sending feedback ❌");
    }
}
