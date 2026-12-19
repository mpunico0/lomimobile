console.log('loaded');

document.getElementById("back").addEventListener('click', () => {
    console.log("Clicked! History length:", window.history.length);
    history.back();
});

setInterval(() =>{
    let d = new Date();
    time.innerHTML = d.toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit', hour12: false
    });
}, 1)

const tabContainers = document.querySelectorAll(".gallery-content, .album-content, .memory-content");

tabContainers.forEach(container => {
    const title = container.querySelector("h1");
    const infoBtn = container.querySelector("button");

    container.addEventListener("scroll", () => {
        if (container.scrollTop > 80) {
            title.style.padding = "0.75rem 1.5rem";
            title.style.fontSize = "1.25rem";
            infoBtn.style.margin = "0.4rem 1rem";
        } else {
            title.style.padding = "1.5rem";
            title.style.fontSize = "2rem";
            infoBtn.style.margin = "1rem";
        }
    });
});

const button = document.getElementById("galleryInfo");
const info = document.getElementById("info");
const bg = document.querySelector(".screen-content");

button.addEventListener("click", event => {
    if(info.style.opacity === "0"){
        info.style.opacity = "1";
        info.style.visibility = "visible"
        bg.style.filter = "blur(2px)";
    }

    else {
        info.style.opacity = "0";
        info.style.visibility = "hidden"
        bg.style.filter = "none"
    }
})