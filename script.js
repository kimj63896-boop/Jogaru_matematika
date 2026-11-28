// =====================================
// 1. НЕГІЗГІ БӨЛІМДЕРДІ АУЫСТЫРУ
// =====================================

function showSection(sectionId, element = null) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.style.display = "none";
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.style.display = "block";
    }

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.remove("active");
    });

    if (element) {
        element.classList.add("active");
    }

    if (sectionId === "profile") updateProfile();
    if (sectionId === "results") updateResultsPage();
}

function openChapter(chapterId) {
    showSection(chapterId);
}

function bastyBet() {
    showSection("theory");
}


// =====================================
// 2. ОРТАҚ ДЕРЕКТЕР
// =====================================

let advancedPracticeScore = 0;
let advancedPracticeDone = {};

let chapterTestResults = {
    1: null,
    2: null,
    3: null
};

let latestTestPercent = 0;
let latestTestTaken = false;
let latestTestScore = 0;
let latestTestNumber = 0;


// =====================================
// 3. ПРАКТИКАЛЫҚ ТАПСЫРМАЛАР
// =====================================
// =====================================
// ПРАКТИКАЛЫҚ ТАПСЫРМАЛАР
// =====================================

function checkPracticeAnswer(inputId, correctAnswer) {
    const input = document.getElementById(inputId);
    const result = document.getElementById(inputId + "Result");

    if (!input || !result) return;

    if (input.value.trim() === "") {
        result.textContent = "Алдымен жауабыңызды енгізіңіз!";
        result.style.color = "orange";
        return;
    }

    const userAnswer = Number(input.value.replace(",", "."));

    if (!Number.isFinite(userAnswer)) {
        result.textContent = "Сан түріндегі жауап енгізіңіз!";
        result.style.color = "red";
        return;
    }

    if (Math.abs(userAnswer - correctAnswer) < 0.001) {
        if (advancedPracticeDone[inputId] !== true) {
            advancedPracticeDone[inputId] = true;
        }

        result.textContent = "Дұрыс жауап! Жарайсыз!";
        result.style.color = "green";
    } else {
        result.textContent = "Қате жауап. Қайталап көріңіз!";
        result.style.color = "red";
    }

    updatePracticeResults();
}


// =====================================
// НӘТИЖЕНІ ЕСЕПТЕУ
// =====================================

function updatePracticeResults() {
    const completed = Object.values(advancedPracticeDone)
        .filter(value => value === true).length;

    advancedPracticeScore = completed;

    const total = 9;
    const percent = Math.round((completed / total) * 100);

    const scoreElement = document.getElementById("practiceResultScore");
    const completedElement = document.getElementById("practiceCompleted");
    const percentElement = document.getElementById("practicePercent");
    const totalElement = document.getElementById("practiceTotal");
    const finalMessage = document.getElementById("practiceFinalMessage");

    if (finalMessage) {
        if (completed === 9) {
            finalMessage.textContent =
                "Құттықтаймыз! Сіз барлық 9 тапсырманы сәтті орындадыңыз!";
            finalMessage.style.color = "green";
        } else if (completed > 0) {
            finalMessage.textContent =
                "Жарайсыз! Сіз " + completed + " тапсырманы орындадыңыз. Қалған тапсырмаларды жалғастырыңыз!";
            finalMessage.style.color = "#9575CD";
        } else {
            finalMessage.textContent =
                "Тапсырмаларды орындау басталған жоқ.";
            finalMessage.style.color = "";
        }
    }

    if (scoreElement) {
        scoreElement.textContent = completed + " / " + total;
    }

    if (completedElement) {
        completedElement.textContent =
            "Дұрыс орындалған тапсырмалар: " + completed + " / " + total;
    }

    if (percentElement) {
        percentElement.textContent = percent + "%";
    }

    if (totalElement) {
        totalElement.textContent =
            "Жалпы ұпай: " + completed + " / " + total;
    }

    if (typeof updateOverallResults === "function") {
        updateOverallResults();
    }

    if (typeof updateHomeProgress === "function") {
        updateHomeProgress();
    }

    if (typeof updateProfile === "function") {
        updateProfile();
    }

    if (typeof saveProgress === "function") {
        saveProgress();
    }
}


// =====================================
// ТАПСЫРМАЛАРДЫ ҚАЙТА БАСТАУ
// =====================================

function resetPracticeTasks() {
    const confirmReset = confirm(
        "Практикалық тапсырмалардың нәтижелерін тазартқыңыз келе ме?"
    );

    if (!confirmReset) return;

    advancedPracticeScore = 0;
    advancedPracticeDone = {};

    for (let i = 1; i <= 9; i++) {
        const input = document.getElementById("answer" + i);
        const result = document.getElementById("answer" + i + "Result");

        if (input) {
            input.value = "";
        }

        if (result) {
            result.textContent = "";
            result.style.color = "";
        }
    }

    updatePracticeResults();
}

// =====================================
// 4. ТЕСТ СҰРАҚТАРЫ МЕН ЖАУАПТАРЫ
// =====================================

const chapterTestQuestions = {

    1: {
        answers: {
            t1q1: "a",
            t1q2: "b",
            t1q3: "c",
            t1q4: "d",
            t1q5: "a",
            t1q6: "b",
            t1q7: "c",
            t1q8: "d",
            t1q9: "a",
            t1q10: "b"
        },

        explanations: {
            t1q1: "Анықтауыш квадрат матрица үшін анықталады.",
            t1q2: "Транспонирлеу кезінде жолдар бағандарға ауысады.",
            t1q3: "Екінші ретті анықтауыш ad - bc формуласы арқылы есептеледі.",
            t1q4: "Бірлік матрицаның негізгі диагоналінде 1 орналасады.",
            t1q5: "Кері матрица болуы үшін анықтауыш нөлге тең болмауы керек.",
            t1q6: "Матрица рангі нөлге тең емес минорлардың ең үлкен ретімен анықталады.",
            t1q7: "Крамер әдісінде белгісіздер анықтауыштар арқылы табылады.",
            t1q8: "Гаусс әдісі элементар түрлендірулерге негізделеді.",
            t1q9: "Біртекті жүйеде бос мүшелер нөлге тең.",
            t1q10: "Матрицаларды көбейту үшін бірінші матрицаның баған саны екінші матрицаның жол санына тең болуы керек."
        }
    },

    2: {
        answers: {
            t2q1: "a",
            t2q2: "b",
            t2q3: "c",
            t2q4: "d",
            t2q5: "a",
            t2q6: "b",
            t2q7: "c",
            t2q8: "d",
            t2q9: "a",
            t2q10: "b"
        },

        explanations: {
            t2q1: "Декарттық координаталар жүйесінде нүкте координаталар арқылы беріледі.",
            t2q2: "Вектордың ұзындығы оның координаталары арқылы есептеледі.",
            t2q3: "Векторларды қосу сәйкес координаталарын қосу арқылы орындалады.",
            t2q4: "Екі нүктенің арақашықтығы координаталар айырмасы арқылы табылады.",
            t2q5: "Нөлдік вектордың ұзындығы нөлге тең.",
            t2q6: "Векторлық көбейтіндінің нәтижесінде вектор алынады.",
            t2q7: "Жазықтық теңдеуі Ax + By + Cz + D = 0 түрінде жазылады.",
            t2q8: "Түзудің бағыттаушы векторы оның бағытын анықтайды.",
            t2q9: "Шеңбер теңдеуі (x-a)² + (y-b)² = R² түрінде жазылады.",
            t2q10: "Квадраттық форма екінші дәрежелі мүшелерден құралады."
        }
    },

    3: {
        answers: {
            t3q1: "a",
            t3q2: "b",
            t3q3: "c",
            t3q4: "d",
            t3q5: "a",
            t3q6: "b",
            t3q7: "c",
            t3q8: "d",
            t3q9: "a",
            t3q10: "b"
        },

        explanations: {
            t3q1: "Комплекс сан нақты және жорамал бөліктерден тұрады.",
            t3q2: "Жорамал бірлік үшін i² = -1.",
            t3q3: "Комплекс санның нақты бөлігі Re(z) арқылы белгіленеді.",
            t3q4: "Комплекс санның модулі нақты және жорамал бөліктері арқылы табылады.",
            t3q5: "Көпмүшеліктің дәрежесі айнымалының ең үлкен дәрежесінің көрсеткіші.",
            t3q6: "Көпмүшелік коэффициенттері нақты немесе комплекс сандар болуы мүмкін.",
            t3q7: "Рационал функция екі көпмүшеліктің қатынасы түрінде беріледі.",
            t3q8: "Бөлшектің бөлімі нөлге тең болмауы керек.",
            t3q9: "Квадрат теңдеудің түбірлері Виет теоремасы арқылы да табылады.",
            t3q10: "Жай бөлшектерге жіктеу рационал бөлшекті қарапайым бөлшектер қосындысы түрінде жазуға мүмкіндік береді."
        }
    }
};


// =====================================
// 5. ТЕСТТІ ТЕКСЕРУ
// =====================================

function checkChapterTest(testNumber) {
    const test = chapterTestQuestions[testNumber];

    if (!test) return;

    let score = 0;
    let answered = 0;
    let analysis = "";

    for (let i = 1; i <= 10; i++) {

        const questionName = "t" + testNumber + "q" + i;

        const selected = document.querySelector(
            'input[name="' + questionName + '"]:checked'
        );

        if (!selected) continue;

        answered++;

        const correctAnswer = test.answers[questionName];
        const isCorrect = selected.value === correctAnswer;

        if (isCorrect) {
            score++;
        }

        const firstInput = document.querySelector(
            'input[name="' + questionName + '"]'
        );

        const card = firstInput
            ? firstInput.closest(".card")
            : null;

        if (card) {
            card.classList.remove("quiz-correct", "quiz-wrong");

            card.classList.add(
                isCorrect ? "quiz-correct" : "quiz-wrong"
            );
        }

        let correctLabel = correctAnswer;
        let userAnswer = selected.value;

        if (card) {
            const labels = card.querySelectorAll("label");

            labels.forEach(label => {
                const radio = label.querySelector("input");

                if (radio && radio.value === correctAnswer) {
                    correctLabel = label.textContent.trim();
                }

                if (radio && radio.checked) {
                    userAnswer = label.textContent.trim();
                }
            });
        }

        analysis += `
            <div class="answer-review">
                <h4>${i}-сұрақ</h4>

                <p class="${isCorrect ? "correct-answer" : "wrong-answer"}">
                    ${isCorrect ? "✓ Дұрыс жауап" : "✗ Қате жауап"}
                </p>

                <p><b>Сіздің жауабыңыз:</b> ${userAnswer}</p>

                <p><b>Дұрыс жауап:</b> ${correctLabel}</p>

                <p>${test.explanations[questionName]}</p>
            </div>
        `;
    }

    if (answered < 10) {
        alert("Барлық 10 сұраққа жауап беріңіз!");
        return;
    }

    const percent = score * 10;

    const grade =
        percent >= 90 ? "Өте жақсы!" :
        percent >= 70 ? "Жақсы!" :
        percent >= 50 ? "Қанағаттанарлық." :
        "Қайталау қажет.";

    const feedback = document.getElementById(
        "test" + testNumber + "Feedback"
    );

    const answersElement = document.getElementById(
        "test" + testNumber + "Answers"
    );

    if (feedback) {
        feedback.style.display = "block";

        feedback.textContent =
            "Нәтиже: " + score + " / 10 ұпай. " +
            "Пайыз: " + percent + "%. " + grade;
    }

    if (answersElement) {
        answersElement.innerHTML = analysis;
    }

    saveChapterTestResult(testNumber, score);

    if (feedback) {
        feedback.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// =====================================
// 6. ТЕСТ НӘТИЖЕСІН САҚТАУ
// =====================================

function saveChapterTestResult(testNumber, score) {

    const percent = score * 10;

    const grade =
        percent >= 90 ? "Өте жақсы" :
        percent >= 70 ? "Жақсы" :
        percent >= 50 ? "Қанағаттанарлық" :
        "Қайталау қажет";

    chapterTestResults[testNumber] = {
        score: score,
        percent: percent,
        grade: grade
    };

    latestTestPercent = percent;
    latestTestScore = score;
    latestTestTaken = true;
    latestTestNumber = testNumber;

    updateResultsPage();
    updateOverallResults();
    updateHomeProgress();
    updateProfile();
    saveProgress();
}


// =====================================
// 7. ТЕСТТІ ҚАЙТА ТАПСЫРУ
// =====================================

function restartChapterTest(testNumber) {

    for (let i = 1; i <= 10; i++) {

        const questionName = "t" + testNumber + "q" + i;

        document.querySelectorAll(
            'input[name="' + questionName + '"]'
        ).forEach(input => {
            input.checked = false;
        });

        const firstInput = document.querySelector(
            'input[name="' + questionName + '"]'
        );

        const card = firstInput
            ? firstInput.closest(".card")
            : null;

        if (card) {
            card.classList.remove("quiz-correct", "quiz-wrong");

            card.querySelectorAll("label").forEach(label => {
                label.classList.remove("answer-selected");
            });
        }
    }

    const feedback = document.getElementById(
        "test" + testNumber + "Feedback"
    );

    const answers = document.getElementById(
        "test" + testNumber + "Answers"
    );

    if (feedback) {
        feedback.style.display = "none";
        feedback.textContent = "";
    }

    if (answers) {
        answers.innerHTML = "";
    }
}


// =====================================
// 8. НӘТИЖЕЛЕР БЕТІ
// =====================================

function updateResultsPage() {

    let totalPercent = 0;
    let completedTests = 0;

    for (let i = 1; i <= 3; i++) {

        const result = chapterTestResults[i];

        const scoreElement = document.getElementById("test" + i + "Score");
        const percentElement = document.getElementById("test" + i + "Percent");
        const gradeElement = document.getElementById("test" + i + "Grade");

        if (result) {

            if (scoreElement) {
                scoreElement.textContent = result.score * 10 + " / 100";
            }

            if (percentElement) {
                percentElement.textContent = result.percent + "%";
            }

            if (gradeElement) {
                gradeElement.textContent = result.grade;
            }

            totalPercent += result.percent;
            completedTests++;

        } else {

            if (scoreElement) scoreElement.textContent = "0 / 100";
            if (percentElement) percentElement.textContent = "0%";
            if (gradeElement) gradeElement.textContent = "Әзірге жоқ";
        }
    }

    const average = completedTests > 0
        ? Math.round(totalPercent / completedTests)
        : 0;

    const lastScore = document.getElementById("lastScore");
    const lastPercent = document.getElementById("lastPercent");
    const lastGrade = document.getElementById("lastGrade");

    if (lastScore) {
        lastScore.textContent = latestTestTaken
            ? latestTestScore * 10 + " / 100"
            : "0 / 100";
    }

    if (lastPercent) {
        lastPercent.textContent = latestTestTaken
            ? latestTestPercent + "%"
            : "0%";
    }

    if (lastGrade) {
        lastGrade.textContent = latestTestTaken
            ? getTestGrade(latestTestPercent)
            : "Әзірге жоқ";
    }

    const profileTest = document.getElementById("profileTest");

    if (profileTest) {
        profileTest.textContent = average + "%";
    }

    updateOverallResults();
}


function getTestGrade(percent) {

    if (percent >= 90) return "Өте жақсы";
    if (percent >= 70) return "Жақсы";
    if (percent >= 50) return "Қанағаттанарлық";

    return "Қайталау қажет";
}


// =====================================
// 9. ЖАЛПЫ ОҚУ НӘТИЖЕСІ
// =====================================

function updateOverallResults() {

    const completed = Object.values(advancedPracticeDone)
        .filter(Boolean).length;

    const practicePercent = Math.round(completed / 9 * 100);

    const completedTestResults = Object.values(chapterTestResults)
        .filter(result => result !== null);

    const testAverage = completedTestResults.length > 0
        ? Math.round(
            completedTestResults.reduce(
                (sum, result) => sum + result.percent, 0
            ) / completedTestResults.length
        )
        : 0;

    const overall = completedTestResults.length > 0
        ? Math.round((practicePercent + testAverage) / 2)
        : practicePercent;

    const percentElement = document.getElementById("overallPercent");
    const gradeElement = document.getElementById("overallGrade");
    const progressBar = document.getElementById("overallProgressBar");

    if (percentElement) {
        percentElement.textContent = overall + "%";
    }

    if (gradeElement) {
        gradeElement.textContent =
            overall >= 85 ? "Өте жақсы нәтиже!" :
            overall >= 60 ? "Жақсы нәтиже!" :
            overall > 0 ? "Тағы да дайындалу қажет." :
            "Нәтиже әлі есептелген жоқ.";
    }

    if (progressBar) {
        progressBar.style.width = overall + "%";
    }
}


// =====================================
// 10. БАСТЫ БЕТТЕГІ ПРОГРЕСС
// =====================================

function updateHomeProgress() {

    const completed = Object.values(advancedPracticeDone)
        .filter(Boolean).length;

    const practicePercent = Math.round(completed / 9 * 100);

    const completedTests = Object.values(chapterTestResults)
        .filter(result => result !== null);

    const testAverage = completedTests.length > 0
        ? Math.round(
            completedTests.reduce(
                (sum, result) => sum + result.percent, 0
            ) / completedTests.length
        )
        : 0;

    const overall = completedTests.length > 0
        ? Math.round((practicePercent + testAverage) / 2)
        : practicePercent;

    const homePractice = document.getElementById("homePractice");
    const homeTest = document.getElementById("homeTest");
    const homeProgress = document.getElementById("homeProgress");
    const homeProgressBar = document.getElementById("homeProgressBar");

    if (homePractice) {
        homePractice.textContent = completed + " / 9";
    }

    if (homeTest) {
        homeTest.textContent = testAverage + "%";
    }

    if (homeProgress) {
        homeProgress.textContent = overall + "%";
    }

    if (homeProgressBar) {
        homeProgressBar.style.width = overall + "%";
    }
}


// =====================================
// 11. ФОРМУЛАЛАРДЫ ІЗДЕУ
// =====================================

function searchFormulas() {

    const searchInput = document.getElementById("formulaSearch");
    const filterInput = document.getElementById("formulaFilter");

    if (!searchInput || !filterInput) return;

    const search = searchInput.value.toLowerCase().trim();
    const filter = filterInput.value;

    const headings = document.querySelectorAll(
        "#formulas .section-title"
    );

    headings.forEach((heading, index) => {

        const cards = heading.nextElementSibling;
        const chapter = String(index + 1);

        if (!cards || !cards.classList.contains("cards")) return;

        const chapterAllowed =
            filter === "all" || filter === chapter;

        let visibleCount = 0;

        cards.querySelectorAll(".card").forEach(card => {

            const matches = card.textContent
                .toLowerCase()
                .includes(search);

            const visible = chapterAllowed && matches;

            card.style.display = visible ? "" : "none";

            if (visible) visibleCount++;
        });

        heading.style.display =
            chapterAllowed && visibleCount > 0 ? "" : "none";

        cards.style.display =
            chapterAllowed && visibleCount > 0 ? "" : "none";
    });
}


// =====================================
// 12. ПРОГРЕСТІ САҚТАУ
// =====================================

function saveProgress() {

    const progress = {
        practiceScore: advancedPracticeScore,
        practiceDone: advancedPracticeDone,
        chapterTestResults: chapterTestResults,
        latestTestPercent: latestTestPercent,
        latestTestTaken: latestTestTaken,
        latestTestScore: latestTestScore,
        latestTestNumber: latestTestNumber
    };

    localStorage.setItem(
        "mathCourseProgress",
        JSON.stringify(progress)
    );
}


// =====================================
// 13. САҚТАЛҒАН ПРОГРЕСТІ ЖҮКТЕУ
// =====================================

function loadProgress() {

    const saved = localStorage.getItem("mathCourseProgress");

    if (saved) {

        try {

            const data = JSON.parse(saved);

            advancedPracticeDone = data.practiceDone || {};

            advancedPracticeScore = Object.values(advancedPracticeDone)
                .filter(Boolean).length;

            if (data.chapterTestResults) {

                chapterTestResults = {
                    1: data.chapterTestResults[1] || null,
                    2: data.chapterTestResults[2] || null,
                    3: data.chapterTestResults[3] || null
                };
            }

            latestTestPercent = Number(data.latestTestPercent) || 0;
            latestTestTaken = Boolean(data.latestTestTaken);
            latestTestScore = Number(data.latestTestScore) || 0;
            latestTestNumber = Number(data.latestTestNumber) || 0;

        } catch (error) {

            console.log("Сақталған нәтижелерді оқу мүмкін болмады.");
        }
    }

    updatePracticeResults();
    updateResultsPage();
    updateHomeProgress();
    updateProfile();
}


// =====================================
// 14. НӘТИЖЕЛЕРДІ ТАЗАРТУ
// =====================================

function clearResults() {

    const confirmClear = confirm(
        "Барлық тест пен практикалық тапсырма нәтижелерін тазартқыңыз келе ме?"
    );

    if (!confirmClear) return;

    advancedPracticeScore = 0;
    advancedPracticeDone = {};

    chapterTestResults = {
        1: null,
        2: null,
        3: null
    };

    latestTestPercent = 0;
    latestTestTaken = false;
    latestTestScore = 0;
    latestTestNumber = 0;

    for (let i = 1; i <= 9; i++) {

        const input = document.getElementById("answer" + i);
        const result = document.getElementById("answer" + i + "Result");

        if (input) input.value = "";
        if (result) result.textContent = "";
    }

    for (let i = 1; i <= 3; i++) {
        restartChapterTest(i);
    }

    localStorage.removeItem("mathCourseProgress");

    updatePracticeResults();
    updateResultsPage();
    updateHomeProgress();
    updateProfile();

    alert("Барлық оқу нәтижелері тазартылды!");
}


// =====================================
// 15–19. ТАРАУ ТАПСЫРМАЛАРЫ
// =====================================

function checkChapterAnswer() {

    checkNumericAnswer(
        "chapter1Answer",
        "chapter1Result",
        13,
        "Дұрыс! Жарайсыз!"
    );
}

function checkChapterAnswer2() {

    checkNumericAnswer(
        "chapter1Answer2",
        "chapter1Result2",
        3,
        "Дұрыс! 2 + 1 = 3"
    );
}

function checkChapterAnswer3() {

    checkNumericAnswer(
        "chapter1Answer3",
        "chapter1Result3",
        4,
        "Дұрыс! Анықтауыш 4-ке тең."
    );
}

function checkChapter2Answer() {

    checkNumericAnswer(
        "chapter2Answer",
        "chapter2Result",
        5,
        "Дұрыс! Вектордың ұзындығы 5-ке тең."
    );
}

function checkChapter3Answer() {

    checkNumericAnswer(
        "chapter3Answer",
        "chapter3Result",
        5,
        "Дұрыс! Көпмүшеліктің дәрежесі 5-ке тең."
    );
}


// =====================================
// 20. ОРТАҚ САНДЫҚ ЖАУАПТЫ ТЕКСЕРУ
// =====================================

function checkNumericAnswer(inputId, resultId, correctAnswer, successText) {

    const input = document.getElementById(inputId);
    const result = document.getElementById(resultId);

    if (!input || !result) return;

    if (input.value.trim() === "") {
        result.textContent = "Жауапты енгізіңіз!";
        result.style.color = "orange";
        return;
    }

    const answer = Number(input.value);

    if (
        Number.isFinite(answer) &&
        Math.abs(answer - correctAnswer) < 0.001
    ) {

        result.textContent = successText;
        result.style.color = "green";

    } else {

        result.textContent = "Қате. Қайталап есептеп көріңіз!";
        result.style.color = "red";
    }
}


// =====================================
// 21. ЖЕКЕ КАБИНЕТ
// =====================================

function saveStudentProfile() {

    const input = document.getElementById("studentName");
    const message = document.getElementById("profileMessage");

    if (!input || !message) return;

    const name = input.value.trim();

    if (name === "") {

        message.textContent = "Аты-жөніңізді енгізіңіз!";
        message.style.color = "red";
        return;
    }

    localStorage.setItem("studentName", name);

    message.textContent = "Профиль сәтті сақталды!";
    message.style.color = "green";

    updateProfile();
}


function updateProfile() {

    const name = localStorage.getItem("studentName");
    const input = document.getElementById("studentName");

    if (name && input && input.value !== name) {
        input.value = name;
    }

    const completed = Object.values(advancedPracticeDone)
        .filter(Boolean).length;

    const practicePercent = Math.round(completed / 9 * 100);

    const completedTests = Object.values(chapterTestResults)
        .filter(result => result !== null);

    const testPercent = completedTests.length > 0
        ? Math.round(
            completedTests.reduce(
                (sum, result) => sum + result.percent, 0
            ) / completedTests.length
        )
        : 0;

    const overall = completedTests.length > 0
        ? Math.round((practicePercent + testPercent) / 2)
        : practicePercent;

    const practice = document.getElementById("profilePractice");
    const test = document.getElementById("profileTest");
    const progress = document.getElementById("profileProgress");
    const bar = document.getElementById("profileProgressBar");

    if (practice) {
        practice.textContent = completed + " / 9";
    }

    if (test) {
        test.textContent = testPercent + "%";
    }

    if (progress) {
        progress.textContent = overall + "%";
    }

    if (bar) {
        bar.style.width = overall + "%";
    }

    const first = document.getElementById("achievementFirst");
    const practiceAchievement = document.getElementById("achievementPractice");
    const testAchievement = document.getElementById("achievementTest");

    if (first) {
        first.style.opacity = completed >= 1 ? "1" : "0.5";
    }

    if (practiceAchievement) {
        practiceAchievement.style.opacity =
            completed === 9 ? "1" : "0.5";
    }

    if (testAchievement) {
        testAchievement.style.opacity =
            testPercent === 100 && completedTests.length > 0
                ? "1"
                : "0.5";
    }
}


// =====================================
// 22. САЙТ АШЫЛҒАНДА ПРОГРЕСТІ ЖҮКТЕУ
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll('.page-section[id^="test"]').forEach(section => {

        section.querySelectorAll('input[type="radio"]').forEach(input => {

            const card = input.closest(".card");
            const label = input.closest("label");

            if (card) {
                card.classList.add("quiz-question");
            }

            if (label) {

                label.classList.add("answer-option");

                input.addEventListener("change", function () {

                    const group = document.querySelectorAll(
                        'input[name="' + input.name + '"]'
                    );

                    group.forEach(radio => {

                        const optionLabel = radio.closest("label");

                        if (optionLabel) {

                            optionLabel.classList.toggle(
                                "answer-selected",
                                radio.checked
                            );
                        }
                    });
                });
            }
        });
    });

    loadProgress();
    updateProfile();
});