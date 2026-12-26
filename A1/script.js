function Time() {
    document.getElementById("Clock").innerText = "Time: " + new Date().toLocaleTimeString();
}

Time();
setInterval(Time, 1000);