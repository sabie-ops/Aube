let translations = {};

fetch("translations.json")
    .then(response => response.json())
    .then(data => {

        translations = data;

        const savedLanguage = localStorage.getItem("language") || "fr";

        loadLanguage(savedLanguage);

    });

function loadLanguage(lang){

    localStorage.setItem("language", lang);

    // Text

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if(translations[lang][key]){

            element.innerHTML = translations[lang][key];

        }

    });

    // Placeholders

    document.querySelectorAll("[data-placeholder]").forEach(element => {

        const key = element.dataset.placeholder;

        if(translations[lang][key]){

            element.placeholder = translations[lang][key];

        }

    });

    // Active button

    document.getElementById("fr-btn").classList.toggle("active", lang === "fr");

    document.getElementById("en-btn").classList.toggle("active", lang === "en");

}

document.getElementById("fr-btn").addEventListener("click", () => {

    loadLanguage("fr");

});

document.getElementById("en-btn").addEventListener("click", () => {

    loadLanguage("en");

});