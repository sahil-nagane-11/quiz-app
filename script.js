                // Home Page call Section
const startBtn = document.querySelector("#startBtn");
const homePage = document.querySelector(".homePage");

                    // Quiz Question Page Call Section 
const quizPage = document.querySelector(".quizPage");
const timeLeft = document.querySelector("#timeLeft");
const displayQuestion = document.getElementById("question");
const opt1=document.getElementById("opt1");
const opt2=document.getElementById("opt2");
const opt3=document.getElementById("opt3");
const opt4=document.getElementById("opt4");
const options=document.querySelectorAll("input[name=q1]");
const next=document.getElementById("next");
const previousBtn = document.getElementById("pre");
const submit = document.getElementById("submit");
const questionCount=document.getElementById("questionCount");
const exitBtn = document.getElementById("exitBtn")

                    // Result Page Call Section 
const resultPage = document.querySelector(".resultPage");
const resHeading = document.querySelector(".resHeading");
const scoreHead = document.querySelector("#scoreHead");
const resScore = document.querySelector("#resScore");
const goHomeBtn = document.querySelector("#goHomeBtn");
const restartBtn = document.querySelector("#restartBtn");
const reviewContainer = document.querySelector(".reviewContainer");
const reviewAnswer = document.querySelector("#reviewAnswer");
const viewAnsBtn = document.querySelector("#viewAnsBtn");



                    // Home Starting Page JS File 

startBtn.addEventListener("click",()=>{
    homePage.style.visibility="hidden";
    quizPage.style.visibility="visible";
});


                    // Quiz Question Page JS File 

const questions=[
    {
        question:"What is HTML",
        a:"Hyper Text Markup Language",
        b:"Hyper Text Machine Language",
        c:" Hello Text Markup Language",
        d:"Hyper Transfer Machine Language",
        ans:"a"
    },
    {
        
        question:"What is CSS",
        a:"Cascading Style Sheet",
        b:"Cascading Style Shot",
        c:"Castle Style Sheet",
        d:"Castle Style Shot",
        ans:"a"
    },
    {
        question:"What is JS",
        a:"Java Style",
        b:"Java Script",
        c:"Java Sheet",
        d:"Java Shot",
        ans:"b" 
    },
    {
        question:"What is SQL",
        a:"Structured Quantum Language ",
        b:"Style Query Language",
        c:"Structured Query Language",
        d:"Stylesheet Query Language",
        ans:"c"
    }
];
let userAnswer = [];
userAnswer.length=questions.length;

let currentQuestion=0;
let scoreRes=0;
let count = 0;
let selectedAns = "";
let formSubmitted = false;

 const clearOptions = ()=>{
    options.forEach(option=>{
        option.checked =false;
    })
    
    
}

const handleAnswerSelection = () =>{
    options.forEach(scoreNum=>{scoreNum.addEventListener("click",()=>{
        selectedAns = scoreNum.id;
        if(scoreNum.checked){
          
            
            userAnswer[currentQuestion] = selectedAns;

            
            
        }              
        
    })}
);


}
handleAnswerSelection();

const updateQuestionCount = ()=>{
    count = `Question ${currentQuestion+1}/${questions.length}`;
    questionCount.innerText=count;
}


const loadQuestion=()=>{    
    displayQuestion.innerText=`Q${currentQuestion+1}.${questions[currentQuestion].question}`;
    opt1.innerText=questions[currentQuestion].a;
    opt2.innerText=questions[currentQuestion].b;
    opt3.innerText=questions[currentQuestion].c;
    opt4.innerText=questions[currentQuestion].d;
    clearOptions();
    updateQuestionCount();
   
    
}
loadQuestion();

const preOptions = () =>{
    options.forEach(preOpt =>{
        if(preOpt.id===userAnswer[currentQuestion]){
            preOpt.checked=true;
            
        }
         
    })
}

const clearUserAns = () => {
  userAnswer = [];
};

const nextQuestion=()=>{
    next.addEventListener("click",()=>{
            if(formSubmitted === false){
                if(currentQuestion<questions.length-1){
                    currentQuestion++;
                    loadQuestion();
                    preOptions();
                   
                    
                }
            }
    });
      
}

nextQuestion();

                    //Previous Questions


const previousFun = ()=>{
    
    displayQuestion.innerText=`Q${currentQuestion} ${questions[currentQuestion-1].question}`;
    opt1.innerText = questions[currentQuestion-1].a;
    opt2.innerText = questions[currentQuestion-1].b;
    opt3.innerText = questions[currentQuestion-1].c;
    opt4.innerText = questions[currentQuestion-1].d;

    count = `Question ${currentQuestion}/${questions.length}`;
    questionCount.innerText=count;
   
    
    
}
previousBtn.addEventListener("click",()=>{
    if(formSubmitted===false){
        if(currentQuestion>0){
            previousFun();
            currentQuestion--;
            preOptions();
        }
    }
})

                    //Submit Section
submit.addEventListener("click", ()=>{
    resultPage.style.visibility="visible";
    quizPage.style.visibility="hidden";
    formSubmitted = true;
});

exitBtn.addEventListener("click",()=>{
    homePage.style.visibility="visible";
    quizPage.style.visibility="hidden";
    resultPage.style.visibility="hidden";
    reviewContainer.style.display = "none";
    
    
    clearTimeCount()
    clearUserAns();
});


                    // Result Page JS File 



const calculateScore =()=>{
    for(let i=0; i<questions.length; i++){
        if(userAnswer[i]===questions[i].ans){
            scoreRes++;

        }
    }

}  


const showRes = ()=>{
       
        resScore.innerText=`Score:${scoreRes}/${questions.length}`;
     
        if(scoreRes===questions.length){
           
            scoreHead.innerText="Excellent Work!";
        }
        else if(scoreRes>=3){
         
            scoreHead.innerText = "Nice Work!";
        }
        else if(scoreRes<=2){
            
            scoreHead.innerText="Poor! You have to improve Your Skills";
        }
   

}

const showUserAnswer = ()=>{
    
    questions.forEach((showQ , i )=> {
      
        if(!userAnswer[i]){   
            reviewAnswer.insertAdjacentHTML(
                "beforeend",
                    `<h1 id="showQ">Q${i+1}: ${showQ.question}</h1>
                    <p>Your Ans: Not Selected</p>
                    <h3>Answer: ${showQ.ans}</h3>`
            );
         
        }
        else{
            
            reviewAnswer.insertAdjacentHTML(
                "beforeend",
                    `<h1 id="showQ">Q${i+1}: ${showQ.question}</h1>
                    <h4 id="showUserAns">Your Ans: ${userAnswer[i]}</h4>
                    <h3 id="showQAns">Answer: ${showQ.ans}</h3>`
            );
           
        }
    })
}



                    //  Time Section //

const time = questions.length * 60000;

                    //Time Left Count//


let timeCountId;
let seconds = time/1000;
const timeCount = ()=>{
    seconds--;

    timeLeft.innerText = `Time Left : ${seconds}s`;
    if(seconds<=0){
        submit.click();
    }
    
}
const setTimeCount = ()=>{
    timeLeft.innerText =`Time Left : ${time/1000}s`;
    timeCountId = setInterval(timeCount , 1000 );
}




startBtn.addEventListener("click", ()=>{
    count = 0;
    selectedAns = "";
    scoreRes=0;
    currentQuestion = 0;
    formSubmitted = false;
    setTimeCount();
    loadQuestion();
    
});

            //Time Clear Section
const clearTimeCount = ()=>{
    clearInterval(timeCountId);
    return seconds = time/1000;
}

submit.addEventListener("click",()=>{
    showUserAnswer();
    calculateScore();
    showRes();
    clearTimeCount();
    clearOptions();

   

});

exitBtn.addEventListener("click" ,()=>{
    reviewContainer.style.display = "none";
    clearTimeCount();
} );

                    // Result Page buttons//
goHomeBtn.addEventListener("click",()=>{
    homePage.style.visibility = "visible";
    quizPage.style.visibility = "hidden";
    resultPage.style.visibility = "hidden";
    reviewContainer.style.display = "none";
    selectedAns = "";
    scoreRes = 0;
    currentQuestion = 0;
    formSubmitted = false;
    loadQuestion();
    clearTimeCount();
});

restartBtn.addEventListener("click" , ()=>{
    homePage.style.visibility = "hidden";
    quizPage.style.visibility = "visible";
    resultPage.style.visibility = "hidden";
    reviewContainer.style.display = "none";
    count = 0;
    selectedAns = "";
    reviewAnswer.innerText = "";
    scoreRes = 0;
    currentQuestion = 0;
    formSubmitted = false;
    clearTimeCount();
    setTimeCount();
    loadQuestion();
    clearOptions();
    clearUserAns();
});
viewAnsBtn.addEventListener("click" , ()=>{
    reviewContainer.style.display = "block";

})

             