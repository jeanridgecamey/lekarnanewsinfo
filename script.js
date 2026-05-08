// hamburger menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// search
const searchInput = document.getElementById("searchInput");
const articles = document.querySelectorAll(".news-card");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    articles.forEach(article => {
        if(article.innerText.toLowerCase().includes(value)){
            article.style.display = "block";
        } else {
            article.style.display = "none";
        }
    });
});

// dark mode
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// translation button simple
const translateBtn = document.getElementById("translateBtn");
let french = true;

translateBtn.addEventListener("click", () => {
    if(french){
        document.querySelector("#articles h2").innerText = "Popular Articles";
        document.querySelector("#categories h2").innerText = "Categories";
        document.querySelector("#latest h2").innerText = "Latest News";
        document.querySelector("#local-news h2").innerText = "Local News";
        document.querySelector("#international-news h2").innerText = "International News";
        document.querySelector("#faits-divers h2").innerText = "Miscellaneous News";
        document.querySelector("#personnalite h2").innerText = "Personality of the Day";
        french = false;
    } else {
        document.querySelector("#articles h2").innerText = "Articles populaires";
        document.querySelector("#categories h2").innerText = "Catégories";
        document.querySelector("#latest h2").innerText = "Dernières nouvelles";
        document.querySelector("#local-news h2").innerText = "Actualités Locales";
        document.querySelector("#international-news h2").innerText = "Actualités Internationales";
        document.querySelector("#faits-divers h2").innerText = "Faits Divers";
        document.querySelector("#personnalite h2").innerText = "Personnalité du Jour";
        french = true;
    }
});