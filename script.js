// =========================================================================
// BASE DE DONNÉES DES QUESTIONS-RÉPONSES (À METTRE À JOUR PAR L'ENSEIGNANT)
// =========================================================================
const flashcardData = {
    "Chapitre 1 : masse et volume": [
        { question: "Qu'est-ce que le volume ?", answer: "C'est la <b>place occupée</b> par un objet." },
        { question: "Quel est le symbole du volume ?", answer: "C'est <b>V</b>." },
        { question: "Avec quel instrument mesure-t-on le volume ?", answer: "On mesure le volume avec une <b>éprouvette graduée</b>." },
        { question: "Quelle est <b>l'unité</b> du volume ?", answer: "C'est le <b>mètre cube</b>, de symbole <b>m<sup>3</sup></b>." },
        { question: "Donner l'unité <b>courante</b> du volume.", answer: "C'est le <b>litre</b>, de symbole <b>L</b>." },
        { question: "Qu'est-ce que la masse ?", answer: "La masse d'un objet représente la <b>quantité de matière</b> composant l'objet." },
        { question: "Quel est le symbole de la masse ?", answer: "C'est <b>m</b>." },
        { question: "Quel instrument permet de mesurer la masse ?", answer: "On mesure la masse avec une <b>balance</b>." },
        { question: "Quelle est l'unité de la masse ?", answer: "L'unité de la masse est le <b>kilogramme</b>, de symbole <b>kg</b>." },
        { question: "1 m = ...... dm ?", answer: "1 m = 10 dm" },
        { question: "1 m = ...... cm ?", answer: "1 m = 100 cm" },
        { question: "1 m = ...... mm ?", answer: "1 m = 1000 mm" },
        { question: "1 m = ...... dam ?", answer: "1 m = 0,1 dam" },
        { question: "1 m = ...... hm ?", answer: "1 m = 0,01 hm" },
        { question: "1 m = ...... km ?", answer: "1 m = 0,001 km" }
    ],
    "Chapitre 2 : les mélanges": [
        { question: "Qu'est-ce qu'un mélange?", answer: "C'est une matière contenant <b> plusieurs constituants</b>." },
        { question: "Qu'est-ce qu'un corps pur?", answer: "C'est une matière contenant <b>un seul constituant</b>." },
        { question: "Qu'est-ce qu'un mélange homogène ?", answer: "C'est un mélange dont on <b>ne distingue pas</b> les constituants à l'oeil nu." },
        { question: "Qu'est-ce qu'un mélange hétérogène ?", answer: "C'est un mélange dont on <b>distingue</b> des constituants à l'oeil nu." },
        { question: "A quoi s'appplique le mot soluble : un solide, un liquide et/ou un gaz ?", answer: "Le mot soluble s'applique à un <b>solide</b> (et à un gaz aussi)." },
        { question: "Que veut dire soluble ?", answer: "Soluble veut dire qu'un solide (ou un gaz) se dissout dans un liquide : le solide (ou le gaz) et le liquide forment un mélange homogène." },
        { question: "Quel est le contraire de soluble ?", answer: "C'est <b>insoluble</b>." },
        { question: "A quoi s'applique le mot miscible : un solide, un liquide ou un gaz ?", answer: "Le mot miscible s'applique à des <b>liquides</b>." },
        { question: "Que veut dire miscible ?", answer: "Miscible veut dire qu'un liquide forme un mélange homogène avec un autre liquide." },
        { question: "A qui s'applique le mot saturé : un solide, un liquide ou un gaz ?", answer: "Le mot saturé s'applique à un <b>liquide</b>." },
        { question: "Que veut dire saturé ?", answer: "Un liquide est saturé quand un solide (ou un gaz) ne peut plus s'y dissoudre. Ils forment un mélange hétérogène." },
        { question: "Quelle technique pour séparer les constituants d'un mélange hétérogène liquide-solide", answer: "Décantation et/ou filtration" },
        { question: "Quelle technique pour séparer les constituants d'un mélange hétérogène liquide-liquide ?", answer: "Décantation" },
        { question: "Quelle technique pour séparer les constituants d'un mélange homogène ?", answer: "Distillation" },
        { question: "Qu'est-ce que la décantation ?", answer: "Technique de séparation des constituants d'un mélange hétérogène : les constitutants les plus ''lourds'' retombent au fond du récipient sous l'effet de la gravité." },
        { question: "Qu'est-ce la filtration ?", answer: "Technique de séparation des constituants d'un mélange hétérogène liquide-solide : les particules solides restent dans le filtre, le liquide passe (c'est le <b>filtrat</b>)." },
        { question: "Qu'est-ce que la distillation ?", answer: "Technique de séparation des constituants d'un mélange homogène : on chauffe le mélange,le constituant qui se vaporise en 1er est récupéré après refroidissement dans un réfrigérant à eau." }
    ]
    // Pour ajouter un chapitre, ajoutez une virgule après le crochet ] ci-dessus et copiez le modèle :
    /* ,
    "Chapitre 2 : Nom du chapitre": [
        { question: "Question 1 ?", answer: "Réponse 1." },
        { question: "Question 2 ?", answer: "Réponse 2." }
    ]
    */
};

// =========================================================================
// LOGIQUE DE L'APPLICATION
// =========================================================================

// Structure sauvegardée :
// {
//   "Nom du chapitre": {
//      correct: 0,
//      total: 0,
//      questions: {
//          "Texte de la question": { correct: 0, total: 0, attempts: [true, false, ...] }
//      }
//   }
// }
let studentScores = JSON.parse(localStorage.getItem('flashcards_student_history_v2')) || {};

let currentChapter = Object.keys(flashcardData)[0];
let currentIndex = 0;
let isFlipped = false;

const chapterSelect = document.getElementById('chapterSelect');
const cardElement = document.getElementById('card');
const questionText = document.getElementById('questionText');
const answerText = document.getElementById('answerText');
const cardCounter = document.getElementById('cardCounter');
const scoreText = document.getElementById('scoreText');

function getChapterData(chapter) {
    if (!studentScores[chapter]) {
        studentScores[chapter] = { correct: 0, total: 0, questions: {} };
    }
    if (!studentScores[chapter].questions) {
        studentScores[chapter].questions = {};
    }
    return studentScores[chapter];
}

function getQuestionData(chapter, questionKey) {
    const chapData = getChapterData(chapter);
    if (!chapData.questions[questionKey]) {
        chapData.questions[questionKey] = { correct: 0, total: 0, attempts: [] };
    }
    return chapData.questions[questionKey];
}

function saveScores() {
    localStorage.setItem('flashcards_student_history_v2', JSON.stringify(studentScores));
}

// --- Modale d'aide ---
function openHelpModal() {
    document.getElementById('helpModal').classList.remove('hidden');
}

function closeHelpModal() {
    document.getElementById('helpModal').classList.add('hidden');
}

// --- Modale d'historique ---
function openHistoryModal() {
    const histSelect = document.getElementById('historyChapterSelect');
    histSelect.innerHTML = '';
    for (let chapter in flashcardData) {
        let option = document.createElement('option');
        option.value = chapter;
        option.textContent = chapter;
        if (chapter === currentChapter) option.selected = true;
        histSelect.appendChild(option);
    }
    renderHistoryModal();
    document.getElementById('historyModal').classList.remove('hidden');
}

function closeHistoryModal() {
    document.getElementById('historyModal').classList.add('hidden');
}

function selectHistoryChapter(chapter) {
    document.getElementById('historyChapterSelect').value = chapter;
    renderHistoryModal();
}

function renderHistoryModal() {
    const selectedChap = document.getElementById('historyChapterSelect').value;

    // 1. Cartes récapitulatives par chapitre
    const overviewDiv = document.getElementById('chaptersOverview');
    overviewDiv.innerHTML = '';

    for (let chapter in flashcardData) {
        const chapScore = getChapterData(chapter);
        const percent = chapScore.total === 0 ? 0 : Math.round((chapScore.correct / chapScore.total) * 100);
        const isActive = chapter === selectedChap ? 'active' : '';

        const cardDiv = document.createElement('div');
        cardDiv.className = `chap-stat-card ${isActive}`;
        cardDiv.onclick = () => selectHistoryChapter(chapter);
        cardDiv.innerHTML = `
            <div class="chap-stat-title">${chapter}</div>
            <div class="chap-stat-numbers">${chapScore.correct} / ${chapScore.total} (${percent}%)</div>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${percent}%;"></div>
            </div>
        `;
        overviewDiv.appendChild(cardDiv);
    }

    // 2. Détail question par question pour le chapitre sélectionné
    document.getElementById('historyDetailTitle').textContent = `Détail des questions — ${selectedChap}`;
    const tbody = document.getElementById('historyQuestionBody');
    tbody.innerHTML = '';

    const cards = flashcardData[selectedChap] || [];
    cards.forEach((card, index) => {
        const qStat = getQuestionData(selectedChap, card.question);
        const tr = document.createElement('tr');

        let badgeHtml = `<span class="badge-score badge-none">Non tentée</span>`;
        if (qStat.total > 0) {
            const pct = Math.round((qStat.correct / qStat.total) * 100);
            let badgeClass = 'badge-low';
            if (pct >= 80) badgeClass = 'badge-good';
            else if (pct >= 50) badgeClass = 'badge-mid';
            badgeHtml = `<span class="badge-score ${badgeClass}">${qStat.correct}/${qStat.total} (${pct}%)</span>`;
        }

        // Afficher les 5 derniers essais sous forme d'icônes
        let attemptsHtml = '<span style="color:#bdc3c7;">—</span>';
        if (qStat.attempts && qStat.attempts.length > 0) {
            const lastFive = qStat.attempts.slice(-5);
            attemptsHtml = lastFive.map(ok => ok ? '✅' : '❌').join(' ');
        }

        tr.innerHTML = `
            <td><strong>${index + 1}.</strong> ${card.question}</td>
            <td style="text-align: center;">${badgeHtml}</td>
            <td style="text-align: center; letter-spacing: 2px;">${attemptsHtml}</td>
        `;
        tbody.appendChild(tr);
    });
}

window.onclick = function(event) {
    const helpModal = document.getElementById('helpModal');
    const historyModal = document.getElementById('historyModal');
    if (event.target === helpModal) closeHelpModal();
    if (event.target === historyModal) closeHistoryModal();
};

// --- Gestion des chapitres et cartes ---
function initChapters() {
    chapterSelect.innerHTML = '';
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

function updateScoreDisplay() {
    let score = getChapterData(currentChapter);
    let percent = score.total === 0 ? 0 : Math.round((score.correct / score.total) * 100);
    scoreText.textContent = `Score : ${score.correct} / ${score.total} (${percent}%)`;
}

function answerCard(isCorrect) {
    let cards = flashcardData[currentChapter];
    if (!cards || cards.length === 0) return;

    // Mise à jour du score du chapitre
    let chapScore = getChapterData(currentChapter);
    chapScore.total++;
    if (isCorrect) chapScore.correct++;

    // Mise à jour du score de la question précise
    const currentQuestion = cards[currentIndex].question;
    let qScore = getQuestionData(currentChapter, currentQuestion);
    qScore.total++;
    if (isCorrect) qScore.correct++;
    qScore.attempts.push(isCorrect);

    saveScores();
    updateScoreDisplay();
    nextCard();
}

function resetScore() {
    if (confirm(`Remettre à zéro les scores et l'historique du chapitre "${currentChapter}" ?`)) {
        studentScores[currentChapter] = { correct: 0, total: 0, questions: {} };
        saveScores();
        updateScoreDisplay();
    }
}

function resetAllScores() {
    if (confirm("Voulez-vous vraiment effacer tout votre historique sur l'ensemble des chapitres ?")) {
        studentScores = {};
        saveScores();
        updateScoreDisplay();
        renderHistoryModal();
    }
}

function displayCard() {
    let cards = flashcardData[currentChapter] || [];

    if (cards.length === 0) {
        questionText.innerHTML = "Aucune carte disponible dans ce chapitre.";
        answerText.innerHTML = "";
        cardCounter.textContent = "0 / 0";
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
        cardCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
        updateScoreDisplay();
    };

    if (isFlipped) {
        cardElement.classList.remove('is-flipped');
        isFlipped = false;
        setTimeout(updateCardContent, 200);
    } else {
        updateCardContent();
    }
}

function toggleCard() {
    let cards = flashcardData[currentChapter];
    if (!cards || cards.length === 0) return;
    cardElement.classList.toggle('is-flipped');
    isFlipped = !isFlipped;
}

function nextCard() {
    let cards = flashcardData[currentChapter];
    if (!cards || cards.length === 0) return;
    currentIndex = (currentIndex + 1) % cards.length;
    displayCard();
}

function prevCard() {
    let cards = flashcardData[currentChapter];
    if (!cards || cards.length === 0) return;
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    displayCard();
}

// Raccourcis clavier (Flèches gauche/droite, Espace, Échap)
document.addEventListener('keydown', (e) => {
    const helpOpen = !document.getElementById('helpModal').classList.contains('hidden');
    const historyOpen = !document.getElementById('historyModal').classList.contains('hidden');

    if (e.code === 'Escape') {
        if (helpOpen) closeHelpModal();
        if (historyOpen) closeHistoryModal();
        return;
    }

    if (helpOpen || historyOpen) return;

    if (e.code === 'Space') {
        e.preventDefault();
        toggleCard();
    } else if (e.code === 'ArrowRight') {
        nextCard();
    } else if (e.code === 'ArrowLeft') {
        prevCard();
    }
});

initChapters();
displayCard();
