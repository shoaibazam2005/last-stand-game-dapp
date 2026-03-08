let pot = 0;
let lastDepositor = "";
let timer = 60; // 60 seconds countdown
let interval;

const potDiv = document.getElementById("pot");
const timerDiv = document.getElementById("timer");
const depositList = document.getElementById("depositList");
const depositButton = document.getElementById("depositButton");

function updateUI() {
    potDiv.innerText = `Pot: ${pot.toFixed(3)} BTC`;
    timerDiv.innerText = formatTime(timer);
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

function addDepositor(name) {
    const li = document.createElement("li");
    li.innerText = name;
    depositList.prepend(li);
    if (depositList.childElementCount > 5) {
        depositList.removeChild(depositList.lastChild);
    }
}

depositButton.onclick = () => {
    // simulate deposit
    const depositor = "Player" + Math.floor(Math.random() * 1000);
    lastDepositor = depositor;
    pot += 0.001;
    timer = 60; // reset timer
    addDepositor(depositor);
    updateUI();
};

function startTimer() {
    interval = setInterval(() => {
        timer--;
        updateUI();
        if (timer <= 0) {
            clearInterval(interval);
            alert(`Time's up! ${lastDepositor} wins ${pot.toFixed(3)} BTC`);
            pot = 0;
            timer = 60;
            updateUI();
            depositList.innerHTML = "";
            startTimer(); // restart timer
        }
    }, 1000);
}

updateUI();
startTimer();    let pot = 0;
let lastDepositor = "";
let timer = 60; // countdown seconds
let interval;

const potDiv = document.getElementById("pot");
const timerDiv = document.getElementById("timer");
const depositList = document.getElementById("depositList");
const depositButton = document.getElementById("depositButton");

function updateUI() {
    potDiv.innerText = `Pot: ${pot.toFixed(3)} BTC`;
    timerDiv.innerText = formatTime(timer);
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

function addDepositor(name) {
    const li = document.createElement("li");
    li.innerText = name;
    depositList.prepend(li);
    if (depositList.childElementCount > 5) {
        depositList.removeChild(depositList.lastChild);
    }
}

depositButton.onclick = () => {
    const depositor = "Player" + Math.floor(Math.random() * 1000);
    lastDepositor = depositor;
    pot += 0.001;
    timer = 60; // reset timer
    addDepositor(depositor);
    updateUI();
};

function startTimer() {
    interval = setInterval(() => {
        timer--;
        updateUI();
        if (timer <= 0) {
            clearInterval(interval);
            alert(`Time's up! ${lastDepositor} wins ${pot.toFixed(3)} BTC`);
            pot = 0;
            timer = 60;
            updateUI();
            depositList.innerHTML = "";
            startTimer();
        }
    }, 1000);
}

updateUI();
startTimer();