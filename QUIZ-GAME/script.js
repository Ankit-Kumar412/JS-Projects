/* Declaring the list of Q to be ussed in the quiz  */

const Question=[
  {
    "id": 1,
    "category": "Science",
    "question": "What is the most abundant gas in the Earth's atmosphere?",
    "options": [
      "Oxygen",
      "Carbon Dioxide",
      "Nitrogen",
      "Hydrogen"
    ],
    "correct_answer": "Nitrogen"
  },
  {
    "id": 2,
    "category": "Geography",
    "question": "What is the capital city of Australia?",
    "options": [
      "Sydney",
      "Melbourne",
      "Canberra",
      "Brisbane"
    ],
    "correct_answer": "Canberra"
  },
  {
    "id": 3,
    "category": "Technology",
    "question": "What does the acronym 'HTTP' stand for?",
    "options": [
      "HyperText Transfer Protocol",
      "HyperText Transmission Process",
      "Hyperlink Transfer Technology",
      "HyperText Translation Protocol"
    ],
    "correct_answer": "HyperText Transfer Protocol"
  },
  {
    "id": 4,
    "category": "History",
    "question": "In what year did the Titanic sink in the Atlantic Ocean?",
    "options": [
      "1905",
      "1912",
      "1920",
      "1898"
    ],
    "correct_answer": "1912"
  },
  {
    "id": 5,
    "category": "General Knowledge",
    "question": "How many keys are on a standard grand piano?",
    "options": [
      "64",
      "72",
      "88",
      "96"
    ],
    "correct_answer": "88"
  }
]

const totalQuestions=Question.length;//gives the total number of Q in the quiz

//now updating the total number of Q in the quis according to the number of Q

const TotalQspan=document.querySelector("#total-question"); 
TotalQspan.textContent=totalQuestions;

let currentQIndex=0;
let score=0;
let answerDisabled=false;// to stop multiple clicking to the buttons by the user 

// Logic Behind the start btn 
const startQuizBtn=document.querySelector("#start-btn");
const restartQuizBtn=document.querySelector("#restart");

startQuizBtn.addEventListener("click",startQuiz);


const scoreSpan=document.querySelector("#score");
const startScreen=document.querySelector("#start-screen");
const quizScreen=document.querySelector("#quiz-screen");
const progressBar=document.querySelector("#progress");
const questionText=document.querySelector("#question-text");
const answerContainer=document.querySelector("#answer-container");
const currentQspan=document.querySelector("#current-question");
const resultScreen=document.querySelector("#result-screen");

// logic behind the starting the Quiz 

function startQuiz(){
  // reset vars
currentQIndex=0;
score=0;
scoreSpan.innerHTML=score;

// now startinfg the start screen and switching of  the lobby screen
startScreen.classList.remove("active");
quizScreen.classList.add("active");

// now Q are needed to be shown in the screen
showQuestion();


}

function showQuestion(){
  answerDisabled=false;
  const currentQuestion=Question[currentQIndex];

currentQspan.innerHTML=currentQIndex+1;// this will show at which Q a particular user is 
// claculating the progress of the user and showing in the progress bar 
const progressPercentage=((currentQIndex+1)/totalQuestions)*100;
progressBar.style.width=progressPercentage+"%";

// Q is selected form the list and is displayed in the screen
let question=Question[currentQIndex].question;
questionText.innerHTML=question;


// making the inner html of the answer container empty so that the previous options can be removed form the screen 
answerContainer.innerHTML="";


// now declaring the array of the optios to loop so that we are able to create the options in hte screen
let optionsArray=Array.from(Question[currentQIndex].options);

optionsArray.forEach((option)=>{
  const button=document.createElement('button');
  button.textContent=option;
  button.classList.add("ans-btn");// basically for the css in the ui

  // adding the event listner to each button
button.addEventListener("click",check);
// appending each button in the document 
answerContainer.appendChild(button);


});

}


function check(event){
// checking if the answer was already marked ??
if(answerDisabled)return;

answerDisabled=true;

// the button clicked by the user 
const btnClicked=event.target ;// this returns the exact html  of the container which was clicked by the user 
const btnText=btnClicked.textContent; // to to extract the text content form the button;
const correct_answer=Question[currentQIndex].correct_answer;// accessing the correct answer 
let isCorrect=false;

// Convert the container's child buttons into an array to loop over them
Array.from(answerContainer.children).forEach((button) => {
  if (button.textContent === correct_answer) {
    button.classList.add("correct");
    isCorrect=true;
  } else if (button.textContent === btnText) {
    // If this is the wrong button the user clicked, turn it red
    button.classList.add("incorrect"); 
  }
});

// if the answer found was correct then -->
// score is incrreased by one 
// change of the score in the ui is made 
if(isCorrect){
  score++;
scoreSpan.textContent=score;
}

// now adding  a time limit to the Q by using the set time out function
// the current Q index will advance 
// checked if the  quiz was over or not 
// if over then result screen is set active 
// else the show Q function is called again and agin 
// its like a stacking technique

setTimeout(()=>{
  currentQIndex++;
// checking if the quiz is over or not
if(currentQIndex>=Question.length){

  // the quiz Q window is closed 
  quizScreen.classList.remove("active");
// the result screen window is activated
  resultScreen.classList.add("active");
  // a function for making the result, and giving the overall remarks to the test giver 
  showResult();
  
}
else{
  // the quiz is not over so the next Q is called 
  showQuestion();
}

},1000);


}

// the final score is displyed on the screen of the test giver 
// a result message is printed 
// if the user wants to give back the test then the retake btn is activated 


const finalScoreSpan=document.querySelector("#final-score");
const possibleScore=document.querySelector("#possible-score");
const finalVerdict=document.querySelector("#result-message");
const restartBtn=document.querySelector("#restart");

function showResult(){

finalScoreSpan.textContent=score;
possibleScore.textContent=Question.length;

// the verdict about the quiz score 
const verdict="";
if(score<=1){
  vertict="Very Poor Performance";
}
else if(score>1&&score<=4){
  verdict="Nice Score , Can be improved !!"
}
else{
  verdict="A perfect score !!";
}

// giving the user its verdict 
finalVerdict.textContent=verdict;

restartBtn.addEventListener("click",restartQuiz);


}

function restartQuiz(){
  // the result screen is switched off 
  resultScreen.classList.remove("active");

  // the start Quiz function is called as the user want to give the quiz again;
  startQuiz();
}



