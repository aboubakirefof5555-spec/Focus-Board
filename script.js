const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const countSpan = document.getElementById("task-count");
const themeBtn = document.getElementById("theme-toggle");
const langSelect = document.getElementById("lang-select");

// --- TRADUCTIONS ---
const translations = {
    fr: {
        title: "Focus Board",
        placeholder: "Ajouter une nouvelle tâche",
        remaining: "Tâches en cours :",
        alertEmpty: "Tu dois écrire une tâche !"
    },
    en: {
        title: "Focus Board",
        placeholder: "Add a new task",
        remaining: "Tasks remaining:",
        alertEmpty: "You must enter a task!"
    }
};

let currentLang = localStorage.getItem("app_lang") || "fr";

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("app_lang", lang);
    langSelect.value = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}

langSelect.addEventListener("change", (e) => {
    setLanguage(e.target.value);
});

// --- THÈME (DARK / LIGHT) ---
let currentTheme = localStorage.getItem("app_theme") || "dark";

function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-theme");
        themeBtn.textContent = "☀️";
    } else {
        document.body.classList.remove("light-theme");
        themeBtn.textContent = "🌙";
    }
    localStorage.setItem("app_theme", theme);
}

themeBtn.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(currentTheme);
});

// --- GESTION DES TÂCHES ---
function addTask() {
    if (inputBox.value.trim() === '') {
        alert(translations[currentLang].alertEmpty);
        return;
    }
    
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    inputBox.value = "";
    saveData();
    updateCount();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
        updateCount();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
        updateCount();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
    updateCount();
}

function updateCount() {
    let totalTasks = listContainer.getElementsByTagName("li").length;
    let checkedTasks = listContainer.getElementsByClassName("checked").length;
    countSpan.innerHTML = totalTasks - checkedTasks;
}

// Initialisation au chargement
applyTheme(currentTheme);
setLanguage(currentLang);
showTask();
