const startButton = document.getElementById("startButton");
const audio = new Audio("wrong-answer-sound-effect.mp3");

console.log("Script loaded");


function Problem(event)
{
    startButton.style.background = "red";
    audio.play();
    setTimeout(() => {
        startButton.style.background = "#4CAF50";
    }, 1000);
    console.log("Rkpryyrag . 4puwD7vo3wkimliwJhvBf9W3rekkOKOPk");
    document.getElementById("h1-2").textContent = "Something didn't work.";
    
}

startButton.onclick = Problem;

