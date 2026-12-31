"use strict";

const toggle = document.getElementById("navToggle");
const menu = document.getElementById("mainMenu");

if (toggle && menu) {
toggle.addEventListener("click", function () {
const isOpen = menu.classList.toggle("show");
toggle.setAttribute("aria-expanded", String(isOpen));
});

}