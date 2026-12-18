
// Завдання 1. Вподобайка під дописом

const likeBtn = document.querySelector(".like-btn-js");
const likeCount = document.querySelector(".like-count-js");

likeBtn.addEventListener("click", () => {
  const isLiked = likeBtn.getAttribute("aria-pressed") === "true";

  if (isLiked) {
    likeBtn.textContent = "♡ Подобається";
    likeCount.textContent = Number(likeCount.textContent) - 1;
    likeBtn.setAttribute("aria-pressed", "false");
  } else {
    likeBtn.textContent = "♥ Вподобано";
    likeCount.textContent = Number(likeCount.textContent) + 1;
    likeBtn.setAttribute("aria-pressed", "true");
  }
});


// Завдання 2. Галерея товару через делегування подій

const thumbnails = document.querySelector(".thumbnails");
const mainImage = document.querySelector(".main-image-js");

thumbnails.addEventListener("click", (event) => {
  const thumbBtn = event.target.closest(".thumb-js");

  // Перевіряємо, чи натиснули саме на кнопку мініатюри
  if (!thumbBtn || !thumbnails.contains(thumbBtn)) {
    return;
  }

  // Знаходимо зображення всередині натиснутої кнопки
  const thumbImage = thumbBtn.querySelector("img");

  // Оновлюємо велике зображення
  mainImage.src = thumbImage.src;
  mainImage.alt = thumbImage.alt;

  // Змінюємо aria-pressed для всіх мініатюр
  const allThumbs = thumbnails.querySelectorAll(".thumb-js");

  allThumbs.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });

  thumbBtn.setAttribute("aria-pressed", "true");
});
