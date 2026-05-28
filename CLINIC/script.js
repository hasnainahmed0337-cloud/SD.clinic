// LOADER

window.addEventListener("load", function () {

  document.querySelector(".loader-wrapper")
  .style.display = "none";

});

// MOBILE MENU

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.onclick = () => {

  navbar.classList.toggle("active");

};

// AOS

AOS.init({

  duration: 1200,
  once: true

});