
//Select all required element
const start_btn = document.querySelector(".start_btn button");
const info_box = document.querySelector(".info_box");
const exit_btn = info_box.querySelector(".buttons .quit");
const continue_btn = info_box.querySelector(".buttons .restart");
const quiz_box = document.querySelector(".quiz_box");
const result_box = document.querySelector(".result_box");
const option_list = document.querySelector(".option_list");
const time_line = document.querySelector("header .time_line");
const timeText = document.querySelector(".timer .time_left_txt");
const timeCount = document.querySelector(".timer .timer_sec");
const next_btn = document.querySelector("footer .next_btn");

const start_btn_container = document.querySelector(".start_btn");
const view_leaderboard_btn = result_box.querySelector(".view_leaderboard");
const back_to_quiz_select_btn = document.querySelector(".back_to_quiz_select");



//Quiz selection code
let questions = []; //keeps selected quiz
const quizButtons = document.querySelectorAll(".quiz_btn");
quizButtons.forEach(btn => {
    btn.addEventListener("click", () =>{
        let quizID = btn.getAttribute("data-quiz");

           //load selected quiz
    questions = allQuizzes[quizID];

     //Hide quiz selection screen
    document.querySelector(".quiz_select").style.display = "none";


    //show info box
    info_box.classList.add("activeInfo");

    });
    
});

//If start Quiz button is clicked
/*start_btn.onclick = ()=>{
    info_box.classList.add("activeInfo"); //show info box
}*/

//if exit btn is clicked
exit_btn.onclick = ()=>{
    exit_btn.onclick = () => {
    info_box.classList.remove("activeInfo");         // hide info box
    quiz_box.classList.remove("activeQuiz");         // ensure quiz is hidden
    result_box.classList.remove("activeResult");     // ensure result is hidden
    
    document.querySelector(".quiz_select").style.display = "block"; // show quiz selection
};

}

continue_btn.onclick = ()=>{
    info_box.classList.remove("activeInfo"); //hide info box
    quiz_box.classList.add("activeQuiz"); //Show quiz box
    showQuestions(0); //calling showQuestions functions
    queCounter(1); //passing 1 parameter to queCounter
    startTimer(15); // calling startTimer function
    startTimerLine(0); // calling startTimerline function

}

let timeValue = 15;
let que_count = 0;
let que_numb = 1;
let userScore = 0;
let counter;
let counterLine;
let widthValue = 0;

const restart_quiz = result_box.querySelector(".buttons .restart");
const quit_quiz = result_box.querySelector(".buttons .quit");

//if restartQuiz button is clicked 
restart_quiz.onclick =()=>{
    quiz_box.classList.add("activeQuiz"); //show quiz box
    result_box.classList.remove("activeResult"); //hide result box
    timeValue = 15;
    que_count = 0;
    que_numb = 1;
    userScore = 0;
    widthValue = 0;
    showQuestions(que_count); // calling showQuestions funstion
    queCounter(que_numb); //passing the que_num value to queCounter
    clearInterval(counter); //clear counter
    clearInterval(counterLine); //clear counterLine
    startTimer(timeValue); //calling startTimer function
    startTimerLine(widthValue); //calling startTimerLine function
    timeText.textContent = "Time left"; // change the text of timeText
    next_btn.classList.remove("show"); // hide the next button

}

//if quitQuiz button is clicked
quit_quiz.onclick = ()=>{
    window.location.reload(); //reload the current window
}

back_to_quiz_select_btn.onclick = () => {
    window.location.reload();
}

const bottom_ques_counter = document.querySelector("footer .total_que");

//if next button is clicked
next_btn.onclick =()=>{
    if(que_count < questions.length - 1){//if question count is less than total question length
        que_count++; //increment the que_count value
        que_numb++; //increment the que_numb value
        showQuestions(que_count); //calling showquestion function
        queCounter(que_numb); //passing que_numb to que counter
        clearInterval(counter); //clear counter
        clearInterval(counterLine); //clear counterline
        startTimer(timeValue); //calling startTimer function
        startTimerLine(widthValue);//calling startTimeLine function
        timeText.textContent = "Time Left"; //change time text
        next_btn.classList.remove("show"); //hide the next button

    }else{
        clearInterval(counter); //clear counter
        clearInterval(counterLine); // clear counterline
        showResult();
    }
}

//getting questions and options from array
function showQuestions(index){
    const que_text = document.querySelector(".que_text");

    //creating a new span and div tag for questions and option and passing the value using array
    let que_tag = '<span>' + questions[index].numb + ". " + questions[index].question + '</span>';
    let option_tag = '<div class="option"><span>' + questions[index].options[0] + '</span></div>'
    + '<div class="option"><span>' + questions[index].options[1] + '</span></div>'
    + '<div class="option"><span>' + questions[index].options[2] + '</span></div>'
    + '<div class="option"><span>' + questions[index].options[3] + '</span></div>';
    que_text.innerHTML = que_tag; //adding new span inside que_tag
    option_list.innerHTML = option_tag; //adding new div tag inside the option tag

    const option = option_list.querySelectorAll(".option");

    //set onclick attribute to all available options
    for(i=0; i < option.length; i++){
        option[i].setAttribute("onclick", "optionSelected(this)");
    }
}

//creating the new div tags which is for icon
let tickIconTag = '<div class="icon tick"><i class="fas fa-check"></i></div>';
let crossIconTag = '<div class="icon cross"><i class="fas fa-times"></i></div>';

// if user clicked on option
function optionSelected(answer){
    clearInterval(counter); //clear counter
    clearInterval(counterLine); // clear counterLine
    let userAns = answer.textContent; //getting user selected option
    let correcAns = questions[que_count].answer; //getting correct answer
    const allOptions = option_list.children.length; // getting all option item

    if(userAns == correcAns){//if user answer is equal to array's correct answer
        userScore += 1; //increasing score by 1
        answer.classList.add("correct"); //adding green color to correct answer
        answer.insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon to correct answer
        console.log("Correct answer");
        console.log("Your correct answers = " + userScore);
        
    }else{
        answer.classList.add("incorrect"); //adding red color to correct selected option
        answer.insertAdjacentHTML("beforeend", crossIconTag);
        console.log("wrong answer");

        for(i=0; i < allOptions; i++){
            if(option_list.children[i].textContent == correcAns){ //if there is an option which is matched to an array answer
                option_list.children[i].setAttribute("class", "option correct"); //adding green color
                option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon
            }
        }
    }

  
    for(i=0; i < allOptions; i++){
        option_list.children[i].classList.add("disabled"); //once user select an option then disable option
    }
    next_btn.classList.add("show"); //show the next button if user selected any option
}

function showResult(){
    info_box.classList.remove("activeInfo") //hide info box
    quiz_box.classList.remove("activeQuiz"); // hide quiz box
    result_box.classList.add("activeResult"); //show result box
    const scoreText = result_box.querySelector(".score_text");
    if(userScore > 3) {//if user score more than 3
        //creating a new span tag and passing the user score number and total question number
        let scoreTag = '<span> Amazing!, you got <p>'+ userScore + '</p> out of <p>' + questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag; //addingnew span tag inside score_text
        }
        else if(userScore > 1){// if you score more than 1
            let scoreTag = '<span>and Nice try!, you got <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p></span>';
            scoreText.innerHTML = scoreTag;
        }
        else{//if user score less than one
            let scoreTag = '<span>and sorry!, you got only <p>' + userScore +'</p> out of <p>' + questions.length + '</p></span>';
            scoreText.innerHTML = scoreTag;
        }

            saveToLeaderboard(userScore);
            
}

function startTimer(time){
    counter = setInterval(timer, 1000);
    function timer(){
        timeCount.textContent = time; //changing the value of timeCount with time value
        time--; //decrement time value
        if(time < 9){ //if Timer is lesser than 9
            let addZero = timeCount.textContent;
            timeCount.textContent = "0" + addZero; //add a 0 before time value
            }
            if(time < 0){// if time is less than 0
                clearInterval(counter); //clear counter
                timeText.textContent = "Time off"; // changethe time text to time off
                const allOptions = option_list.children.length // getting all options item
                let correcAns = questions[que_count].answer; //getting all correct answer from array
                for(i=0; i < allOptions; i++){
                    if(option_list.children[i].textContent == correcAns){ //if there is an option which is matched to an array answer
                        option_list.children[i].setAttribute("class", "option correct"); //adding green color to matched option
                        option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon to matched option
                        console.log("Time Off: Auto selected correct answer.");

                    }
                }
                for(i=0; i < allOptions; i++){
                    option_list.children[i].classList.add("disabled"); //once user select an option then disable all options
                }
                next_btn.classList.add("show"); // show the next button if user selected any option

            }
               }
            }

            function startTimerLine(time){
                counterLine = setInterval(timer, 29);
                function timer(){
                    time += 1; //upgrading time value with 1
                    time_line.style.width = time + "px"; //increasing timeline with px by time value
                    if(time > 549){//if time value is greater than 549
                        clearInterval(counterLine); //clear counterline

                    }
                }
            }

 
            function queCounter(index){
                //creating a new span tag and passing the question number and total question
                let totalQueCounTag = '<span><p>'+ index +'<p>/</p>'+ questions.length +'</p> Questions</span>';
;
                bottom_ques_counter.innerHTML = totalQueCounTag; //adding new span tag inside bottom_ques_counter
            }
   
            function saveToLeaderboard(score){
                let playerName = prompt("Enter your name");
                if(!playerName || playerName.trim() === ""){
                    playerName = "player";
                }
                let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

               
                leaderboard.push({
                    name: playerName,
                    score: score,
                    date: new Date().toLocaleString()
                });
                leaderboard.sort((a, b) => b.score - a.score);

                leaderboard = leaderboard.slice(0, 10);
                localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

 
            }

            //Show Leaderboard function
            function showLeaderboard(){
                const leaderboardBox = document.querySelector(".leaderboard_box");
                const list = document.querySelector(".leaderboard_list");

                let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
                list.innerHTML = "";

                leaderboard.forEach((entry, index) => {
                    list.innerHTML += `<li>${index + 1}. Name: ${entry.name} Score: ${entry.score} - <small>${entry.date}</small></li>`;

                });
                leaderboardBox.style.display = "block";
                quiz_box.classList.remove("activeQuiz");


            }

            view_leaderboard_btn.onclick = () => {
    result_box.classList.remove("activeResult");
    showLeaderboard();
};
back_to_quiz_select_btn.onclick = () => {
    resetQuizState();  // reset game values

    // Hide leaderboard
    document.querySelector(".leaderboard_box").style.display = "none";

    // Show quiz selection page
    document.querySelector(".quiz_select").style.display = "block";

    // Hide result and quiz boxes if they are active
    quiz_box.classList.remove("activeQuiz");
    result_box.classList.remove("activeResult");
};

function resetQuizState() {
    clearInterval(counter);
    clearInterval(counterLine);
    timeValue = 15;
    que_count = 0;
    que_numb = 1;
    userScore = 0;
    widthValue = 0;
}

           

        


