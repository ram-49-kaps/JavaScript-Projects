const questions = [
    {
        question :"What is the Largest Animal in the World?",
        answers :[
            {text:"Shark ", correct:false},
            {text:"Blue Whale", correct:true},
            {text:"Dolphin", correct:false},
            {text:"Octopus", correct:false},
        ]
    },
    {
        question :"What is the Fastest Land Animal?",
        answers :[
            {text:"Lion", correct:false},
            {text:"Elephant", correct:false},
            {text:"Elephant", correct:false},
            {text:"Cheetah", correct:true},
        ]
    },  
    {
        question :"What is the Largest Bird in the World?",
        answers :[
            {text:"Eagle", correct:false},
            {text:"Parrot", correct:false},
            {text:"Ostrich", correct:true},
            {text:"Penguin", correct:false},
        ]
    },
    {
        question :"What is the Largest Mammal in the World?",
        answers :[
            {text:"Giraffe", correct:false},
            {text:"Elephant", correct:false},
            {text:"Blue Whale", correct:true},
            {text:"Lion", correct:false},
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-Buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0; 
 
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0; 
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answers => {
        const button = document.createElement("button");
        button.innerHTML = answers.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answers.correct){
            button.dataset.correct = answers.correct;
        }
        button.addEventListener('click', function(e){
            const selectbtn = e.target;
            const isCorrect = selectbtn.dataset.correct === "true";
            if(isCorrect){
                selectbtn.classList.add("correct");
                score++;
            }
            else{
                selectbtn.classList.add("incorrect")
            }
            Array.from(answerButtons.children).forEach(button => {
                if(button.dataset.correct === "true"){
                    button.classList.add("correct");
                }
                button.disabled = "true";
            });
            nextButton.style.display = "block";
        });
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    if(score === questions.length){
        triggerConfetti();
    }
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block"
}
function handleNextbutton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}
nextButton.addEventListener('click',()=>{
    if(currentQuestionIndex < questions.length){
        handleNextbutton();
    }
    else{
        startQuiz();
    }
})
startQuiz();
function triggerConfetti() {
    // Show confetti container
    document.getElementById("confetti").style.display = "block";

    // Trigger the confetti effect
    confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
    });

    // Hide the confetti container after a few seconds
    setTimeout(() => {
        document.getElementById("confetti").style.display = "none";
    }, 5000);  // Keep confetti visible for 5 seconds
}