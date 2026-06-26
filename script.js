
const textDatabase = {
    facile: [
        "le petit chat noir dort sur le tapis du salon depuis ce matin il est tres calme et attend sa nourriture avec patience",
        "un grand arbre vert se dresse au milieu de la cour ses feuilles bougent doucement sous le vent léger de cette belle journee",
        "chaque matin il prend un bon cafe chaud en lisant un livre simple sur une chaise confortable pres de la fenetre ouverte",
        "la musique douce permet de se concentrer pendant le travail sur ordinateur tout devient plus facile quand on garde le calme toujours",
        "les enfants aiment courir dans le parc public pendant les vacances ils jouent au ballon et partagent un délicieux gateau ensemble"
    ],
    moyen: [
        "Le développement web demande une grande rigueur, notamment lors de l'écriture des scripts en JavaScript Vanilla.",
        "Aujourd'hui, de nombreux programmeurs utilisent l'intelligence artificielle pour concevoir des applications fluides et rapides.",
        "Il est essentiel de tester son code régulièrement sur différents navigateurs afin de garantir une expérience utilisateur parfaite.",
        "Le design d'une interface responsive s'adapte automatiquement à la taille de l'écran, que ce soit sur un mobile ou un PC.",
        "La persistance des données locales est rendue possible dans le navigateur web grâce à l'utilisation simplifiée du localStorage."
    ],
    difficile: [
        "L'utilisation d'une fonction fléchée (const f = x => x * 2;) en ES6+ optimise drastiquement la concision du code source JavaScript !",
        "Vérifiez l'index de votre tableau : array[i-1] != null && total_WPM >= 60.5. Attention aux caractères spéciaux (like #, @, &).",
        "Une requête asynchrone asyn/await sur l'API 'https://api.typerush.io/v1/scores' renvoie un statut HTTP 200 (OK) au format JSON.",
        "Le responsive design s'appuie sur les media queries CSS3, par exemple : @media screen and (max-width: 375px) { font-size: 14px; }.",
        "Erreur fatale de syntaxe : document.getElementById('input').addEventListener('input', (e) => { console.log(e.target.value); });"
    ]
};


let currentText = "";
let timerInterval = null;
let startTime = null;
let isTracking = false;
let totalTypedChars = 0;
let errorsCount = 0;


const levelSelect = document.getElementById("level-select");
const bestWpmDisplay = document.getElementById("best-wpm");
const liveTimerDisplay = document.getElementById("live-timer");
const textDisplay = document.getElementById("text-display");
const textInput = document.getElementById("text-input");
const btnRestart = document.getElementById("btn-restart");

const modal = document.getElementById("result-modal");
const resWpm = document.getElementById("res-wpm");
const resAccuracy = document.getElementById("res-accuracy");
const resTime = document.getElementById("res-time");
const performanceMessage = document.getElementById("performance-message");
const btnCloseModal = document.getElementById("btn-close-modal");


window.addEventListener("DOMContentLoaded", () => {
    initTest();
    levelSelect.addEventListener("change", initTest);
    textInput.addEventListener("input", handleInput);
    btnRestart.addEventListener("click", initTest);
    btnCloseModal.addEventListener("click", () => modal.classList.add("hidden"));
});


function initTest() {
    clearInterval(timerInterval);
    timerInterval = null;
    startTime = null;
    isTracking = false;
    totalTypedChars = 0;
    errorsCount = 0;
    liveTimerDisplay.textContent = "0";
    
    textInput.value = "";
    textInput.disabled = false;
    

    const level = levelSelect.value;
    const currentRecord = localStorage.getItem(`typerush_best_${level}`) || "0";
    bestWpmDisplay.textContent = currentRecord;

    
    const textsList = textDatabase[level];
    const randomIndex = Math.floor(Math.random() * textsList.length);
    currentText = textsList[randomIndex];

    
    textDisplay.innerHTML = "";
    currentText.split("").forEach((char, index) => {
        const span = document.createElement("span");
        span.textContent = char;
        if (index === 0) span.classList.add("char-current");
        textDisplay.appendChild(span);
    });

    textInput.focus();
}


function handleInput(e) {
    const inputValue = textInput.value;
    const textSpans = textDisplay.querySelectorAll("span");
    
  
    if (!isTracking && inputValue.length > 0) {
        isTracking = true;
        startTime = Date.now();
        timerInterval = setInterval(() => {
            const secondsElapsed = Math.floor((Date.now() - startTime) / 1000);
            liveTimerDisplay.textContent = secondsElapsed;
        }, 1000);
    }

    totalTypedChars = inputValue.length;

    textSpans.forEach((span, index) => {
        const userChar = inputValue[index];

     
        span.classList.remove("char-current");

        if (userChar == null) {
            
            span.className = "";
            if (index === inputValue.length) {
                span.classList.add("char-current"); 
            }
        } else if (userChar === span.textContent) {
            
            span.className = "char-correct";
        } else {
           
            if (!span.classList.contains("char-incorrect")) {
                errorsCount++;
            }
            span.className = "char-incorrect";
        }
    });

    if (inputValue.length >= currentText.length) {
        endTest();
    }
}


function endTest() {
    clearInterval(timerInterval);
    textInput.disabled = true;

    const timeInSeconds = Math.max((Date.now() - startTime) / 1000, 1); 
    const timeInMinutes = timeInSeconds / 60;

   
    const wpm = Math.round((currentText.length / 5) / timeInMinutes);

    
    const correctChars = currentText.length - errorsCount;
   
    const accuracy = Math.max(0, Math.round((correctChars / currentText.length) * 100));

    resWpm.textContent = wpm;
    resAccuracy.textContent = `${accuracy}%`;
    resTime.textContent = `${Math.round(timeInSeconds)}s`;

    performanceMessage.textContent = getPerformanceMessage(wpm, accuracy);

    const level = levelSelect.value;
    const oldRecord = parseInt(localStorage.getItem(`typerush_best_${level}`)) || 0;
    if (wpm > oldRecord && accuracy > 70) { 
        localStorage.setItem(`typerush_best_${level}`, wpm);
        bestWpmDisplay.textContent = wpm;
    }

  
    modal.classList.remove("hidden");
}


function getPerformanceMessage(wpm, accuracy) {
    if (accuracy < 60) return "Attention à votre précision ! Prenez votre temps pour viser les bonnes touches.";
    if (wpm < 30) return "Bon début ! Continuez à vous entraîner régulièrement pour débloquer votre vitesse.";
    if (wpm < 60) return "Rythme très honorable ! Vous maîtrisez bien les bases.";
    return "🚀 Incroyable ! Vous avez une vitesse d'écriture digne d'un développeur professionnel.";
}