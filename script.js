let x  = 1;
const bar = document.querySelector(".bar");
const percent = document.querySelector(".percent");
const message = document.querySelector(".message");

const load = setInterval(() => {
    x++;
    bar.style.width = x + "%";
    percent.textContent = x + "%";

    if (x == 100){
        clearInterval(load);

        message.textContent = "Success"
        message.style.color = "#22c55e"
    }

}, 30);