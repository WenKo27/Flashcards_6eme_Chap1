let flashcardData = JSON.parse(localStorage.getItem('flashcards_app_data')) || {
    "Chapitre 1 : masse et volume": {
        cards: [
            { question: "Qu'est que le volume ?", answer: "C'est la <b>place occupée<b> par un objet" },
            { question: "Quel est le symbole du volume ?", answer: "C'est <b>V</b>." },
            { question: "Avec quel instrument mesure-t-on le volume ?", answer: "On mesure le volume avec une <b>éprouvette graduée</b>" },
            { question: "Quelle est <b>l'</b> unité du volume ?", answer: "C'est le <b>mètre cube</b>, de symbole <b>m<sup>3</sup></b>" },
            { question: "Donner l'unité <b>courante</b> du volume.", answer: "C'est le <b>litre</b>, de symbole <b>L</b>" },
            { question: "Qu'est-ce que la masse ?", answer: "La masse d'un objet représente la <b>quantité de matière</b> composant l'objet." },
            { question: "Quel est le symbole de la masse ?", answer: "C'est <b>m</b>." },
            { question: "Quel instrument permet de mesure la masse ?", answer: "On mesure la masse avec une <b>balance</b>." },
            { question: "Quelle est l'unité de la masse ?", answer: "L'unité de la masse est le <b>kilogramme</b>, de symbole <b>kg</b>." },
            { question: "1 m = ...... dm ?", answer: "1 m = 10 dm" },
            { question: "1 m = ...... cm ?", answer: "1 m = 100 cm" },
            { question: "1 m = ...... mm ?", answer: "1 m = 1000 mm" },
            { question: "1 m = ...... dam ?", answer: "1 m = 0,1 dam" },
            { question: "1 m = ...... hm ?", answer: "1 m = 0,01 hm" },
            { question: "1 m = ...... km ?", answer: "1 m = 0,001 km" }
        ],
        score: { correct: 0, total: 0 }
    }
};

for (let chap in flashcardData) {
    if (Array.isArray(flashcardData[chap])) {
        flashcardData[chap] = {
            cards: flashcardData[chap],
            score: { correct: 0, total: 0 }
        };
    }
}

let currentChapter = Object.keys(flashcardData)[0];
let currentIndex = 0;
let isFlipped = false;
let isEditMode = false;

const chapterSelect = document.getElementById('chapterSelect');
const cardElement = document.getElementById('card');
const questionText = document.getElementById('questionText');
const answerText = document.getElementById('answerText');
const cardCounter = document.getElementById('cardCounter');
const scoreText = document.getElementById('scoreText');
const editQuestion = document.getElementById('editQuestion');
const editAnswer = document.getElementById('editAnswer');
const editorSection = document.getElementById('editorSection');
const modeToggleBtn = document.getElementById('modeToggleBtn');

function toggleMode() {
    isEditMode = !isEditMode;
    const editElements = document.querySelectorAll('.edit-only');

    if (isEditMode) {
        editorSection.classList.remove('hidden');
        editElements.forEach(el => el.classList.remove('hidden'));
        modeToggleBtn.textContent = "🔒 Quitter le Mode Édition (Mode Révision)";
        modeToggleBtn.style.backgroundColor = "#d35400";
    } else {
        editorSection.classList.add('hidden');
        editElements.forEach(el => el.classList.add('hidden'));
        modeToggleBtn.textContent = "🔓 Passer en Mode Édition";
        modeToggleBtn.style.backgroundColor = "#8e44ad";
    }
}

// Fonctions pour la fenêtre modale d'aide
function openHelpModal() {
    document.getElementById('helpModal').classList.remove('hidden');
}

function closeHelpModal() {
    document.getElementById('helpModal').classList.add('hidden');
}

window.onclick = function(event) {
    const modal = document.getElementById('helpModal');
    if (event.target === modal) {
        closeHelpModal();
    }
}

function exportData() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(flashcardData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "sauvegarde_flashcards.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

function importData(event) {
    const fileReader = new FileReader();
    if (event.target.files[0]) {
        fileReader.readAsText(event.target.files[0], "UTF-8");
        fileReader.onload = (e) => {
            try {
                const parsedData = JSON.parse(e.target.result);
                if (parsedData && typeof parsedData === 'object') {
                    flashcardData = parsedData;
                    saveToLocalStorage();
                    initChapters();
                    currentIndex = 0;
                    displayCard();
                    alert("Cartes importées avec succès !");
                } else {
                    alert("Fichier de sauvegarde invalide.");
                }
            } catch (error) {
                alert("Erreur lors de la lecture du fichier JSON.");
            }
        };
    }
}

function insertTag(textareaId, openTag, closeTag) {
    const textarea = document.getElementById(textareaId);
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;

    const selectedText = text.substring(start, end);
    const replacement = openTag + selectedText + closeTag;

    textarea.value = text.substring(0, start) + replacement + text.substring(end);
    textarea.focus();
    textarea.setSelectionRange(start + openTag.length, end + openTag.length);
}

function initChapters() {
    chapterSelect.innerHTML = '';
    
    if (Object.keys(flashcardData).length === 0) {
        flashcardData["Mon premier chapitre"] = {
            cards: [{ question: "Exemple de question", answer: "Exemple de réponse" }],
            score: { correct: 0, total: 0 }
        };
    }

    if (!flashcardData[currentChapter]) {
        currentChapter = Object.keys(flashcardData)[0];
    }

    for (let chapter in flashcardData) {
        let option = document.createElement('option');
        option.value = chapter;
        option.textContent = chapter;
        if (chapter === currentChapter) option.selected = true;
        chapterSelect.appendChild(option);
    }
}

function switchChapter() {
    currentChapter = chapterSelect.value;
    currentIndex = 0;
    displayCard();
}

function addNewChapter() {
    let chapterName = prompt("Nom du nouveau chapitre / dossier :");
    if (chapterName && chapterName.trim() !== "") {
        chapterName = chapterName.trim();
        if (flashcardData[chapterName]) {
            alert("Ce chapitre existe déjà !");
            return;
        }
        flashcardData[chapterName] = {
            cards: [{ question: "Première question", answer: "Première réponse" }],
            score: { correct: 0, total: 0 }
        };
        currentChapter = chapterName;
        saveToLocalStorage();
        initChapters();
        currentIndex = 0;
        displayCard();
    }
}

function renameCurrentChapter() {
    let newName = prompt("Nouveau nom pour ce chapitre :", currentChapter);
    if (newName && newName.trim() !== "") {
        newName = newName.trim();
        if (newName === currentChapter) return;
        
        if (flashcardData[newName]) {
            alert("Un chapitre porte déjà ce nom !");
            return;
        }

        flashcardData[newName] = flashcardData[currentChapter];
        delete flashcardData[currentChapter];
        currentChapter = newName;

        saveToLocalStorage();
        initChapters();
        displayCard();
    }
}

function deleteCurrentChapter() {
    let chaptersCount = Object.keys(flashcardData).length;
    if (chaptersCount <= 1) {
        alert("Vous ne pouvez pas supprimer le dernier chapitre restant.");
        return;
    }

    if (confirm(`Voulez-vous vraiment supprimer tout le chapitre "${currentChapter}" et ses cartes ?`)) {
        delete flashcardData[currentChapter];
        currentChapter = Object.keys(flashcardData)[0];
        saveToLocalStorage();
        initChapters();
        currentIndex = 0;
        displayCard();
    }
}

function updateScoreDisplay() {
    let score = flashcardData[currentChapter].score;
    let percent = score.total === 0 ? 0 : Math.round((score.correct / score.total) * 100);
    scoreText.textContent = `Score : ${score.correct} / ${score.total} (${percent}%)`;
}

function answerCard(isCorrect) {
    let chap = flashcardData[currentChapter];
    if (!chap.cards || chap.cards.length === 0) return;

    chap.score.total++;
    if (isCorrect) {
        chap.score.correct++;
    }
    saveToLocalStorage();
    updateScoreDisplay();
    nextCard();
}

function resetScore() {
    let chap = flashcardData[currentChapter];
    chap.score.correct = 0;
    chap.score.total = 0;
    saveToLocalStorage();
    updateScoreDisplay();
}

function displayCard() {
    let chap = flashcardData[currentChapter];
    let cards = chap ? chap.cards : [];

    if (!cards || cards.length === 0) {
        questionText.innerHTML = "Aucune carte dans ce chapitre.";
        answerText.innerHTML = "Basculez en mode édition pour ajouter des cartes.";
        cardCounter.textContent = "0 / 0";
        editQuestion.value = "";
        editAnswer.value = "";
        updateScoreDisplay();
        return;
    }

    if (currentIndex >= cards.length) {
        currentIndex = cards.length - 1;
    }

    const currentCard = cards[currentIndex];

    const updateCardContent = () => {
        questionText.innerHTML = currentCard.question;
        answerText.innerHTML = currentCard.answer;
        editQuestion.value = currentCard.question;
        editAnswer.value = currentCard.answer;
        cardCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
        updateScoreDisplay();
    };

    if (isFlipped) {
        cardElement.classList.remove('is-flipped');
        isFlipped = false;
        // Attente de la demi-rotation pour changer le texte à l'abri des regards
        setTimeout(updateCardContent, 200);
    } else {
        updateCardContent();
    }
}

function toggleCard() {
    let cards = flashcardData[currentChapter].cards;
    if (!cards || cards.length === 0) return;
    cardElement.classList.toggle('is-flipped');
    isFlipped = !isFlipped;
}

function nextCard() {
    let cards = flashcardData[currentChapter].cards;
    if (!cards || cards.length === 0) return;
    currentIndex = (currentIndex + 1) % cards.length;
    displayCard();
}

function prevCard() {
    let cards = flashcardData[currentChapter].cards;
    if (!cards || cards.length === 0) return;
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    displayCard();
}

function saveCurrentCard() {
    let cards = flashcardData[currentChapter].cards;
    if (!cards || cards.length === 0) return;
    cards[currentIndex].question = editQuestion.value;
    cards[currentIndex].answer = editAnswer.value;
    saveToLocalStorage();
    displayCard();
    alert("Carte modifiée !");
}

function addNewCard() {
    let cards = flashcardData[currentChapter].cards;
    const q = editQuestion.value.trim();
    const a = editAnswer.value.trim();

    if (!q || !a) {
        alert("Veuillez remplir la question et la réponse.");
        return;
    }

    cards.push({ question: q, answer: a });
    currentIndex = cards.length - 1;
    saveToLocalStorage();
    displayCard();
}

function deleteCurrentCard() {
    let cards = flashcardData[currentChapter].cards;
    if (!cards || cards.length === 0) return;

    if (confirm("Supprimer cette carte ?")) {
        cards.splice(currentIndex, 1);
        if (currentIndex >= cards.length && currentIndex > 0) {
            currentIndex--;
        }
        saveToLocalStorage();
        displayCard();
    }
}

function moveCard(direction) {
    let cards = flashcardData[currentChapter].cards;
    if (!cards || cards.length <= 1) return;

    let newIndex = currentIndex + direction;
    if (newIndex < 0 || newIndex >= cards.length) return;

    let temp = cards[currentIndex];
    cards[currentIndex] = cards[newIndex];
    cards[newIndex] = temp;

    currentIndex = newIndex;
    saveToLocalStorage();
    displayCard();
}

function saveToLocalStorage() {
    localStorage.setItem('flashcards_app_data', JSON.stringify(flashcardData));
}

initChapters();
displayCard();