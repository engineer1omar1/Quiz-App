let countSpan = document.querySelector(".count span");
let bullerts = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area");
let answerArea = document.querySelector(".answers-area");
let submitButton = document.querySelector(".submit-button");
let bullets = document.querySelector(".bullets")
let resultsContainer = document.querySelector(".results");
let countdwonNumber = document.querySelector(".countdown");

let currentIndex = 0;
let theRightAnswer = 0;
let countdownInterval;


function getQuestions() {

    let myRequest = new XMLHttpRequest();

    myRequest.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 200) {

            let questionsObject = JSON.parse(this.responseText);

            let qCount = questionsObject.length;

            createBullets(qCount);

            addQuestionData(questionsObject[currentIndex], qCount);

            countdwon(10, qCount)

            submitButton.onclick = () => {

                let theRightAnswer = questionsObject[currentIndex].right_answer;

                currentIndex++;

                checkAnswer(theRightAnswer, qCount);

                quizArea.innerHTML = "";
                answerArea.innerHTML = "";

                addQuestionData(questionsObject[currentIndex], qCount);

                handleBullets();

                clearInterval(countdownInterval)
                countdwon(10, qCount);

                showResults(qCount);

            }
        }

    }

    myRequest.open("Get", "html_questions.json")

    myRequest.send()
}

getQuestions()

function createBullets(num) {

    countSpan.innerHTML = num;

    for (let i = 0; i < num; i++) {

        let bulletsSpan = document.createElement("span");
        
        if (i === 0) {
            bulletsSpan.className = "on"
        }

        bullerts.appendChild(bulletsSpan);

    }

}

function addQuestionData(obj, count) {
    if (currentIndex < count) {
        let questionTitle = document.createElement("h2");

        let textTitle = document.createTextNode(obj["title"])

        questionTitle.appendChild(textTitle);

        quizArea.appendChild(questionTitle);

        for (let i = 1; i <= 4; i++) {

            let mainDiv = document.createElement("div");
            mainDiv.className = "answer";

            let inputRadio = document.createElement("input");
            inputRadio.type = "radio";
            inputRadio.id = `answer_${i}`;
            inputRadio.name = "question";
            inputRadio.dataset.answer = obj[`answer_${i}`];

            if (i === 1) {
                inputRadio.checked = true;
            }

            let theLabel = document.createElement("label");
            theLabel.htmlFor = `answer_${i}`;

            let theLabelText = document.createTextNode(obj[`answer_${i}`]);

            theLabel.appendChild(theLabelText);

            mainDiv.appendChild(inputRadio);
            mainDiv.appendChild(theLabel);

            answerArea.appendChild(mainDiv);

        }
        }
}

function checkAnswer(rAnswer, count) {

    let answers = document.getElementsByName("question");

    let theChoosenAnswer;

    for (let i = 0; i < answers.length; i++) {

        if (answers[i].checked) {
            theChoosenAnswer = answers[i].dataset.answer;
        }

    }

    if (rAnswer === theChoosenAnswer) {

        theRightAnswer++;

    }

}

function handleBullets() {

    let bullets = document.querySelectorAll(".bullets .spans span");
    let bulletsArray = Array.from(bullets)

    bulletsArray.forEach((span, index) => {
        if (currentIndex === index) {
            span.classList.add("on")
        }
    })
}

function showResults(count) {
    let theResults;

    if (currentIndex === count) {
        quizArea.remove();
        answerArea.remove();
        submitButton.remove();
        bullets.remove();

            if (theRightAnswer > count / 2 && theRightAnswer < count) {
                theResults = `<span class="good">Good</span>, ${theRightAnswer} From ${count}`;
                } else if (theRightAnswer === count) {
                theResults = `<span class="perfect">Perfect</span>, All Answers Is Good`;
                } else {
                theResults = `<span class="bad">Bad</span>, ${theRightAnswer} From ${count}`;
                }

                resultsContainer.innerHTML = theResults;
                resultsContainer.style.padding = "10px";
                resultsContainer.style.backgroundColor = "white";
                resultsContainer.style.marginTop = "10px";
            }
}

function countdwon(duration, count) {
    
    if ( currentIndex < count) {

        let minutes, seconds;

        countdownInterval = setInterval(function() {
            minutes = parseInt(duration / 60);
            seconds = parseInt(duration % 60);

            minutes = minutes < 10? `0${minutes}` : `${minutes}`;
            seconds = seconds < 10? `0${seconds}` : `${seconds}`;

            countdwonNumber.innerHTML = `${minutes}:${seconds}`;

            

            if (--duration < 0) {

                clearInterval(countdownInterval);

                submitButton.click();

            }
        }, 1000)
    }

}