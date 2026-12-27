
const chapters = [
    "Девочка по имени Динара",
    "Сила быть собой",
    "Сердце, в котором хватает места всем",
    "Там, где тебя всегда ждут",
    "Красота в её руках",
    "Счастье, которое слышно",
    "Мечтай по-крупному",
    "Женщина, которая вдохновляет",
    "Семейное тепло",
    "Однажды я вошла в Ваш дом",
    "Мечта, которая ждёт своего часа"
];

// Изображения книги
const pages = [
    "images/cover.png",
    "images/dedication.png"
];

for (let i = 1; i <= 11; i++) {
    pages.push(`images/chapter${i}_1.png`);

    if (i !== 4) {
        pages.push(`images/chapter${i}_2.png`);
    }
}

pages.push("images/epilogue_1.png");
pages.push("images/epilogue_2.png");

let currentPage = 0;

const welcome = document.getElementById("welcome");
const reader = document.getElementById("reader");
const final = document.getElementById("final");
const book = document.getElementById("book");
const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");
const pageNumber = document.getElementById("pageNumber");
const contents = document.getElementById("contents");
const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

const mobile = window.matchMedia("(max-width: 700px)");

function pageStep() {
    if (mobile.matches || currentPage < 2) {
        return 1;
    }

    if (currentPage === 8) {
        return 1;
    }

    return 2;
}

// Отображение страниц
function showPage() {
    const step = pageStep();

    leftPage.src = pages[currentPage];

    const showRight =
        step === 2 && currentPage + 1 < pages.length;

    rightPage.hidden = !showRight;
    book.classList.toggle("single", !showRight);

    if (showRight) {
        rightPage.src = pages[currentPage + 1];
    }

    pageNumber.textContent = showRight
        ? `${currentPage + 1}–${currentPage + 2} / ${pages.length}`
        : `${currentPage + 1} / ${pages.length}`;

    document.getElementById("prev").disabled =
        currentPage === 0;

    book.classList.remove("turn");
    void book.offsetWidth;
    book.classList.add("turn");
}

// Открытие книги

function openBook() {
    welcome.hidden = true;
    final.hidden = true;
    reader.hidden = false;
    currentPage = 0;
    showPage();
    window.scrollTo(0, 0);

    // Плавное включение музыки
    if (music.paused) {
        music.volume = 0;

        music.play().then(() => {
            musicButton.textContent = "♫ Выключить";

            const fadeIn = setInterval(() => {
                if (music.paused) {
                    clearInterval(fadeIn);
                    return;
                }

                music.volume = Math.min(
                    music.volume + 0.02, 0.30
                );

                if (music.volume >= 0.30) {
                    clearInterval(fadeIn);
                }
            }, 200);

        }).catch(() => {
            musicButton.textContent = "♫ Музыка";
        });
    }
}


document.getElementById("openBook").onclick = openBook;
document.getElementById("restart").onclick = openBook;

// Следующая страница
function nextPage() {
    if (reader.hidden) return;

    if (currentPage + pageStep() >= pages.length) {
        reader.hidden = true;
        final.hidden = false;
        window.scrollTo(0, 0);
    } else {
        currentPage += pageStep();
        showPage();
        window.scrollTo(0, 0);
    }
}

// Предыдущая страница
function previousPage() {
    if (reader.hidden || currentPage === 0) return;

    let step = 2;

    if (mobile.matches || currentPage <= 2 || currentPage === 9) {
        step = 1;
    }

    currentPage = Math.max(0, currentPage - step);
    showPage();
    window.scrollTo(0, 0);
}

document.getElementById("next").onclick = nextPage;
document.getElementById("prev").onclick = previousPage;

// Возвращение на главный экран
document.getElementById("home").onclick = () => {
    reader.hidden = true;
    final.hidden = true;
    welcome.hidden = false;
    music.pause();
    musicButton.textContent = "♫ Музыка";
};

// Создание оглавления
chapters.forEach((chapter, index) => {
    const option = document.createElement("option");

    option.value = 2 + index * 2 - (index >= 4 ? 1 : 0);
    option.textContent = `Глава ${index + 1}. ${chapter}`;

    contents.appendChild(option);
});

const epilogue = document.createElement("option");
epilogue.value = pages.length - 2;
epilogue.textContent = "Послесловие";
contents.appendChild(epilogue);

contents.onchange = () => {
    currentPage = Number(contents.value);
    showPage();
    contents.selectedIndex = 0;
};

// Музыкальное сопровождение
musicButton.onclick = async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "♫ Выключить";
        } catch {
            alert("Музыка пока не добавлена.");
        }
    } else {
        music.pause();
        musicButton.textContent = "♫ Музыка";
    }
};

// Перелистывание клавиатурой
document.addEventListener("keydown", (event) => {
    if (event.target.tagName === "SELECT") return;

    if (event.key === "ArrowRight") nextPage();
    if (event.key === "ArrowLeft") previousPage();
});

// Адаптация при изменении размера экрана
mobile.addEventListener("change", () => {
    if (!reader.hidden) {
        if (!mobile.matches) {
            if (currentPage > 2 && currentPage < 8) {
                currentPage -= currentPage % 2;
            } else if (currentPage >= 9) {
                currentPage -= (currentPage - 9) % 2;
            }
        }

        showPage();
    }
});
// Создание падающего снега
const snow = document.getElementById("snow");

for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = ["❄", "❅", "❆", "✧"][i % 4];

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 8 + Math.random() * 15 + "px";
    flake.style.animationDuration =
        7 + Math.random() * 12 + "s";
    flake.style.animationDelay =
        -Math.random() * 15 + "s";

    snow.appendChild(flake);
}

// Волшебные золотистые частицы

for (let i = 0; i < 35; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    const size = 2 + Math.random() * 4;

    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    sparkle.style.left =
        Math.random() * 100 + "%";

    sparkle.style.animationDuration =
        8 + Math.random() * 15 + "s";

    sparkle.style.animationDelay =
        -Math.random() * 20 + "s";

    snow.appendChild(sparkle);
}
