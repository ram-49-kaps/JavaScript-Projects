let scrollConatiner = document.querySelector(".gallery");
let back = document.getElementById("back");
let next = document.getElementById("next");

scrollConatiner.addEventListener("wheel", (e) => {
    e.preventDefault();
    scrollConatiner.scrollLeft += e.deltaY;
});

next.addEventListener("click", () => {
    scrollConatiner.style.scrollbehavior = "smooth";
    scrollConatiner.scrollLeft += 900;
})
back.addEventListener("click", () => { 
    scrollConatiner.style.scrollbehavior = "smooth";
    scrollConatiner.scrollLeft -= 900;
})