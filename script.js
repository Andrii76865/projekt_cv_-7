// ==================
// TEMAT + UKRYWANIE
// ==================

const themeBtn = document.getElementById("themeBtn");
const toggleBtn = document.getElementById("toggleBtn");
const projektySection = document.getElementById("projekty");
const themeStyle = document.getElementById("themeStyle");

themeBtn.addEventListener("click", () => {
    const current = themeStyle.getAttribute("href");
    themeStyle.setAttribute("href", current === "red.css" ? "green.css" : "red.css");
});

toggleBtn.addEventListener("click", () => {
    projektySection.classList.toggle("hidden");
});


// ==================
// ZADANIE 5 - FORM
// ==================

const form = document.getElementById("contactForm");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const imie = document.getElementById("imie").value;
    const nazwisko = document.getElementById("nazwisko").value;
    const email = document.getElementById("email").value;
    const wiadomosc = document.getElementById("wiadomosc").value;

    errorMsg.style.color = "red";

    if (!imie || !nazwisko || !email || !wiadomosc) {
        errorMsg.textContent = "Wszystkie pola są wymagane!";
        return;
    }

    const nameRegex = /^[A-Za-zżźćńółęąśŻŹĆĄŚĘŁÓŃ]+$/;
    if (!nameRegex.test(imie) || !nameRegex.test(nazwisko)) {
        errorMsg.textContent = "Imię i nazwisko bez cyfr!";
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMsg.textContent = "Niepoprawny email!";
        return;
    }

    errorMsg.style.color = "green";
    errorMsg.textContent = "Formularz wysłany!";
});


// ==================
// ZADANIE 6 - JSON
// ==================

fetch("data.json")
    .then(res => res.json())
    .then(data => {
        const skills = document.querySelector(".skills");
        data.skills.forEach(s => {
            const li = document.createElement("li");
            li.textContent = s;
            skills.appendChild(li);
        });
    });


// ==================
// ZADANIE 7 - LOCAL STORAGE
// ==================

const addBtn = document.getElementById("addProjektBtn");
const inputProjekt = document.getElementById("newProjekt");
const projektyList = document.getElementById("projektyList");

let projekty = JSON.parse(localStorage.getItem("projekty")) || [];

function render() {
    projektyList.innerHTML = "";

    projekty.forEach((p, i) => {
        const li = document.createElement("li");
        li.textContent = p;

        const btn = document.createElement("button");
        btn.textContent = "Usuń";

        btn.onclick = () => {
            projekty.splice(i, 1);
            localStorage.setItem("projekty", JSON.stringify(projekty));
            render();
        };

        li.appendChild(btn);
        projektyList.appendChild(li);
    });
}

addBtn.onclick = () => {
    const val = inputProjekt.value.trim();
    if (!val) return;

    projekty.push(val);
    localStorage.setItem("projekty", JSON.stringify(projekty));
    inputProjekt.value = "";
    render();
};

render();