const burgerButton = document.querySelector(".header__burger");
const burgerIcon = document.querySelector(".header__burger-icon");
const navMenu = document.querySelector(".header__nav");

let isMenuOpen = false;

function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  navMenu.classList.toggle("header__nav--open", isMenuOpen);
  burgerButton.setAttribute("aria-expanded", String(isMenuOpen));
  burgerButton.setAttribute(
    "aria-label",
    isMenuOpen ? "Закрыть меню" : "Открыть меню",
  );
  if (burgerIcon) {
    burgerIcon.src = isMenuOpen
      ? "./assets/closeBurger.svg"
      : "./assets/burger.svg";
  }
}

burgerButton.addEventListener("click", toggleMenu);
