let count = 0;

let counterDisplay = document.getElementById("counter");
let addButton = document.getElementById("addbtn");
let removeButton = document.getElementById("removebtn");

addButton.addEventListener("click", function () {
    count += 1;
    counterDisplay.innerText = count;
});

removeButton.addEventListener("click", function () {
    if (count > 0) {
        count -= 1;
        counterDisplay.innerText = count;
    }
});