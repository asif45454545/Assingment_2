let questions = [
    {
        question:" Which of the following is not a programming language?",
        option:["Python","HTML","Java","C++"],
        correctAnswer:"HTML",
        time:60,
        marks:2
    },
     {
        question:" What is the capital of Canada?",
        option:["Toronto","Vancouver","Ottawa","Montreal"],
        correctAnswer: "Ottawa",
        time:60,
        marks:5
    },
     {
        question:"Which element has the chemical symbol ‘Fe’?",
        option:["Lead","Iron","Fluorine","Zinc"],
        correctAnswer: "Iron",
        time:60,
        marks:4
    },
     {
        question:"In which year did World War II end?",
        option:["1942","1945","1939","1948"],
        correctAnswer: "1945",
        time:60,
        marks:5
    },
      {
        question:"Who painted the Mona Lisa?",
        option:["Vincent Van Gogh","Pablo Picasso","Michelangelo","Leonardo da Vinci"],
        correctAnswer: "Leonardo da Vinci",
        time:60,
        marks:2
    },
      {
        question:"what is the Capital of Pakistan?",
        option:["Karachi","Lahore","Islamabad","Multan"],
        correctAnswer: "Islamabad",
        time:60,
        marks:2
    },
    {
        question:"Who is the first PM of Pakistan",
        option:["Qaida-e-azam","AlamaIqbal","Sir syed Ahmed Khan","None of them"],
        correctAnswer: "Qaida-e-azam",
        time:60,
        marks:2
    },
];
let questionIndex = 0
let totalMarks = 0
let displayQuestion = document.getElementById("displayQuestion")
let displayOptions = document.getElementById("displayOptions")
let currentQuestionNo = document.getElementById("currentQuestionNo")
let totalQuestionNumber = document.getElementById("totalQuestionNumber")
let timerDisplay = document.getElementById("timerDisplay")
let timer = questions[0].time
let checkAnswer = (a,b,c)=>{
    if(a === b){
        totalMarks += c
    }
    console.log(totalMarks)
    nextQuestion()
}
let renderQuestion = ()=>{
   let currentQuestion = questions[questionIndex]
    currentQuestionNo.innerHTML = questionIndex + 1
    totalQuestionNumber.innerHTML = questions.length
    displayQuestion.innerHTML = currentQuestion.question
    displayOptions.innerHTML = ""
     for(let i=0; i< currentQuestion.option.length; i++){
        let option = currentQuestion.option[i]
        displayOptions.innerHTML +=`<button onclick ="checkAnswer('${currentQuestion.
        correctAnswer}','${option}','${currentQuestion.marks}')">${option}</button>`
    }
}
renderQuestion()
    let nextQuestion = ()=>{
        if(questionIndex + 1 === questions.length){
            alert("Quiz completed and your marks are"+totalMarks)
        }else{
            questionIndex++
            renderQuestion()
            timer = questions[questionIndex].time
            timerDisplay.innerHTML = timer
        }
    }
    let prevQuestion = ()=>{
        questionIndex--
        renderQuestion()
    }
const checkTimer = ()=>{
    const currentQuestion = questions[questionIndex]
    if(timer === 0){
        nextQuestion()
        timer = currentQuestion.time
    }else{
        timer--
    }
    timerDisplay.innerHTML = timer
}

setInterval(checkTimer,1000)