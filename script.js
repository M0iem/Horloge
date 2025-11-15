    let angle = 0;
    const aig = document.querySelector("#horloge .aiguille");

    const tid = setInterval(() => {
        angle = (angle + 6) % 360;
        aig.setAttribute("transform", "rotate(" + angle + ")");
    }, 1000);

    function stopClock() {
        clearInterval(tid);
    }