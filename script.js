// 1. TYPING WORDS
const words = ["Data analytics", "Software development", "Machine learning", "Time series forecasting"];
const typed = document.getElementById("typed");
let wordNumber = 0;
let letters = 0;
let deleting = false;

function type() {
    const word = words[wordNumber];
    letters = deleting ? letters - 1 : letters + 1;
    typed.textContent = word.slice(0, letters);
    let wait = deleting ? 40 : 90;

    if (letters === word.length) {          // word finished: pause, then delete
        deleting = true;
        wait = 1500;
    } else if (letters === 0) {             // word gone: move to the next one
        deleting = false;
        wordNumber = (wordNumber + 1) % words.length;
    }
    setTimeout(type, wait);
}
type();

// 2. COUNT UP AND FILL A RING
function fillRing(ring) {
    const circle = ring.querySelector("span");
    const target = Number(ring.dataset.level);
    let value = 0;
    const timer = setInterval(function () {
        value = value + 1;
        circle.textContent = value + "%";
        circle.style.setProperty("--value", value);
        if (value >= target) clearInterval(timer);
    }, 20);
}

// 3. ANIMATE EACH SECTION WHEN IT COMES INTO VIEW
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("waiting");
        entry.target.querySelectorAll(".ring").forEach(fillRing);
        observer.unobserve(entry.target);   // only animate once
    });
}, { threshold: 0.15 });

document.querySelectorAll("section").forEach(function (section) {
    section.classList.add("waiting");
    observer.observe(section);
});

// 4. READ MORE BUTTONS
document.querySelectorAll(".more-button").forEach(function (button) {
    button.addEventListener("click", function () {
        const more = button.parentElement.querySelector(".more");
        more.hidden = !more.hidden;
        button.textContent = more.hidden ? "Read more" : "Show less";
    });
});

// 5. LIGHT AND DARK MODE
const themeButton = document.getElementById("theme-button");
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    themeButton.textContent = isLight ? "Dark mode" : "Light mode";
});
