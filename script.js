const secondsInput = document.getElementById('secondsInput');
const startButton = document.getElementById('startButton');
const countdownDisplay = document.getElementById('countdownDisplay');

let countdownInterval;
const ALERT_SOUND_URL = './timer.mp3';

function checkNotificationPermission() {
    if (!("Notification" in window)) {
        alert("This browser does not support desktop notification.");
        return;
    }
    if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log("Notification permission granted.");
            } else {
                console.log("Notification permission denied.");
            }
        });
    }
}
checkNotificationPermission();
function showTimerNotification() {
    if (Notification.permission === 'granted') {
        new Notification('Timer finished!', {
            body: 'Your countdown has reached zero.',
        });
    }
}
function playAlertSound() {

    const audio = new Audio(ALERT_SOUND_URL);

    audio.play().catch(error => {
        console.error("Audio playback failed (usually due to user interaction policy):", error);
        alert("Timer finished! (Could not play sound, check browser policy)");
    });
}


function startCountdown() {

    clearInterval(countdownInterval);
    let timeRemaining = parseInt(secondsInput.value, 10);

    if (isNaN(timeRemaining) || timeRemaining <= 0) {
        alert("Please enter a valid number of seconds (greater than 0).");
        countdownDisplay.textContent = "Ready";
        return;
    }

    startButton.disabled = true;
    startButton.textContent = "Counting Down...";


    countdownDisplay.textContent = timeRemaining;

    countdownInterval = setInterval(() => {
        timeRemaining--;

        countdownDisplay.textContent = timeRemaining;


        if (timeRemaining <= 0) {
            clearInterval(countdownInterval);
            handleTimerFinish();
        }
    }, 1000);
}

function handleTimerFinish() {
    countdownDisplay.textContent = "TIME'S UP!";
    startButton.disabled = false;
    startButton.textContent = "Start Timer";
    showTimerNotification();
    playAlertSound();
}
startButton.addEventListener('click', startCountdown);