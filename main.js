// References to DOM Elements
const book = document.querySelector("#book");
const audio = new Audio("audio/hedwigs-theme.mp3");

const paper1 = document.querySelector("#p1");
const paper2 = document.querySelector("#p2");
const paper3 = document.querySelector("#p3");
const paper4 = document.querySelector("#p4");

const audioF1 = document.getElementById("audio-f1");
const f1 = document.getElementById("f1");

const imgB1 = document.getElementById("img-b1");
const imgB2 = document.getElementById("img-b2");
const imgB3 = document.getElementById("img-b3");
const glassOverlay = document.getElementById("glass-overlay");
const brokenImage = document.getElementById("broken-image");

const f2Text = document.querySelector("#f2 .image-text");
const f3Text = document.querySelector("#f3 .image-text");
const f4Text = document.querySelector("#f4 .image-text");

audio.loop = true;

// Add an event listener to the window load event
window.addEventListener("load", () => {
    // Wait for user interaction before playing the audio
    document.addEventListener("keydown", (event) => {
        if (event.key === "ArrowUp") {
            playAudio();
            audio.volume = 0.5;
        }
    });
});
  
  // Function to play the audio
function playAudio() {
    audio.play();
}

// Add event listeners to the image elements
imgB1.addEventListener("click", () => {
    playAudio1();
    const imageBottomText = document.querySelector("#f2 .image-bottom-text");
    typeText(f2Text, f2Text.dataset.text, () => {
        imageBottomText.style.opacity = 1;
    });
});

imgB2.addEventListener("click", () => {
    playAudio2();
    const imageBottomTexts = document.querySelectorAll("#f3 .image-bottom-text");
    typeText(f3Text, f3Text.dataset.text, () => {
      imageBottomTexts[0].style.opacity = 1;
      imageBottomTexts[1].style.opacity = 1;
    });
    setTimeout(() => {
      console.log("Timeout called...");
      breakGlass();
    }, 2500); // break the glass after 1 second
  });

imgB3.addEventListener("click", () => {
    playAudio3();
    const imageBottomText = document.querySelector("#f4 .image-bottom-text");
    typeText(f4Text, f4Text.dataset.text, () => {
        imageBottomText.style.opacity = 1;
    });
});

function breakGlass() {
    document.getElementById("broken-image").style.display = "block";
    console.log("Breaking glass...");
  // display the broken image
  glassOverlay.style.backgroundImage = "url('img/broken.png')";
  glassOverlay.style.backgroundSize = "cover";
  glassOverlay.style.backgroundPosition = "center";
}
// Business Logic
let currentLocation = 1;
let numOfPapers = 4;
let maxLocation = numOfPapers + 1;

function openBook() {
    book.style.transform = "translateX(50%)";
}

function closeBook(isAtBeginning) {
    if(isAtBeginning) {
        book.style.transform = "translateX(0%)";
    } else {
        book.style.transform = "translateX(100%)";
    }
}

function goNextPage() {
    if(currentLocation < maxLocation) {
        switch(currentLocation) {
            case 1:
                openBook();
                paper1.classList.add("flipped");
                textTyped = { f2: false, f3: false, f4: false }; 
                paper1.style.zIndex = 1;
                const audioF1 = document.getElementById("audio-f1");
                audioF1.play();
                break;
            case 2:
                paper2.classList.add("flipped");
                textTyped = { f2: false, f3: false, f4: false }; 
                paper2.style.zIndex = 2;
                setTimeout(() => {
                    audioF1.pause();
                    audioF1.currentTime = 0;
                }, 1000); // add a 1-second delay
                break;
            case 3:
                paper3.classList.add("flipped");
                textTyped = { f2: false, f3: false, f4: false }; 
                paper3.style.zIndex = 3;
                break;
            case 4:
                paper4.classList.add("flipped");
                textTyped = { f2: false, f3: false, f4: false }; 
                paper4.style.zIndex = 4;
                closeBook(false);
                break;
            default:
                throw new Error("unknown state");
        }
        currentLocation++;
    }
}

function goPrevPage() {
    if(currentLocation > 1) {
        switch(currentLocation) {
            case 2:
                closeBook(true);
                paper1.classList.remove("flipped");
                textTyped = { f2: false, f3: false, f4: false };
                paper1.style.zIndex = 4;
                break;
            case 3:
                paper2.classList.remove("flipped");
                textTyped = { f2: false, f3: false, f4: false };
                paper2.style.zIndex = 3;
                break;
            case 4:
                openBook();
                paper3.classList.remove("flipped");
                textTyped = { f2: false, f3: false, f4: false };
                paper3.style.zIndex = 2;
                break;
            case 5:
                openBook();
                paper4.classList.remove("flipped");
                textTyped = { f2: false, f3: false, f4: false };
                paper4.style.zIndex = 1
                break;
            default:
                throw new Error("unknown state");
        }
        currentLocation--;
    }
}

let textTyped = {
    f2: false,
    f3: false,
    f4: false
  };
  
function typeText(element, text, callback) {
    if (!textTyped[element.id]) {
        textTyped[element.id] = true;
        let index = 0;
        setTimeout(() => {
            element.textContent = '';
            let timer = setInterval(() => {
                element.textContent += text[index];
                index++;
                if (index >= text.length) {
                    clearInterval(timer);
                    if (callback) {
                        callback();
                    }
                }
            }, 50); // adjust the speed of the typing effect here
        }, 100); // wait 100ms for the element to become visible
    }
}

function playAudio1() {
    const audio = new Audio("audio/Crucio.mp3");
    audio.volume = 0.5; // Set the volume to 50%
    audio.play();
}

function playAudio2() {
    const audio = new Audio("audio/Avada Kedavra.mp3");
    audio.volume = 1; // Set the volume to 50%
    audio.play();
}

function playAudio3() {
    const audio = new Audio("audio/Protego Diabolica.mp3");
    audio.volume = 0.75; // Set the volume to 50%
    audio.play();
}

// Event Listener for Arrow Keys
//keydown, keypress, keyup, onclick
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        goNextPage();
    } else if (event.key === "ArrowLeft") {
        goPrevPage();
    }
});
