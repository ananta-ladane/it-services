AOS.init();

$(".my-slider").owlCarousel({
    autoplay: true,
    loop: true,
    nav: true,
    navtext: ["<i class='bi bi-chevron-left'></i>", "<i class='bi bi-chevron-right'></i>"],
    responsive: {
        320: {
            items: 1
        }
    },
});


const obtn = document.querySelector("#openbtn");
const list = document.querySelector("#list");
const cbtn = document.querySelector("#clsbtn")

obtn.addEventListener("click", () => {
    list.classList.add("active")
})


cbtn.addEventListener("click", () => {
    list.classList.remove("active")
})