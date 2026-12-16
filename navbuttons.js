document.getElementById("back").addEventListener('click', () => {
    history.back();
});

let time = document.getElementById("time");

setInterval(() =>{
    let d = new Date();
    time.innerHTML = d.toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit', hour12: false
    });
}, 1000)
