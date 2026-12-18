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


document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  if (!header) return;

  function handleScroll(e) {
    if (e.target.scrollTop > 80) {
      header.style.padding = "1rem";
      header.style.fontSize = "1.25rem"; 
    } else {
      header.style.padding = "1.5rem";
      header.style.fontSize = "2rem";    
    }
  }

  document.querySelector(".screen-content")?.addEventListener("scroll", handleScroll);
  document.querySelector(".gallery-content")?.addEventListener("scroll", handleScroll);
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