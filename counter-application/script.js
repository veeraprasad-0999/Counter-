let count = 0;
function inc() {
    let setcount = document.getElementById("countvalue");
    count++;
    setcount.innerHTML = count;

    if (count > 0) {
        setcount.style.color = "red";
    }
}
function dec() {
    if(count <0) {
        count=10;
    }
    let setcount = document.getElementById("countvalue");
    count--;
    setcount.innerHTML = count;

    if (count < 0) {
        setcount.style.color = "blue";
    }
}
function reset() {
    let setcount = document.getElementById("countvalue");
    count = 0;
    setcount.innerHTML = count;
}