// select elements
let  countspan=document.querySelector(".quizinfo .count span")
let contanierbullets=document.querySelector(".bullets .spans")
let questionarea =document.querySelector(".quiz-area");
let  Answerarea=document.querySelector(".answer-area");
let submitbutton=document.querySelector(".submit-button")
let bullets=document.querySelector(".bullets")
let testResult= document.querySelector(".result")
let countdownElement=document.querySelector(".countdown");
// set options
let index=0;
let rigAnswer=0
let intervalcount;
// make Ajsx request
function GetQuestion(){
    let myrequest=new XMLHttpRequest()
    myrequest.onreadystatechange=function(){
        if(this.readyState===4 && this.status===200){
            // console.log(this.responseText);
            let Questionobj=JSON.parse(this.responseText);
            // console.log(Questionobj);
            let questionCount=Questionobj.question.length;
            // create bullets
            creatbullets(questionCount);

            // console.log(questionCount);
            // creation questions
            CreateQuestion(Questionobj.question[index],questionCount);
            // countdown
             countdown(60,questionCount);



            // onclick on submit
            submitbutton.onclick=function(){
                // get right answer
                let rightAnswer=Questionobj.question[index].correctAnswer
                // increase index
                index++
                // check correct answer
                checkedAnswer(rightAnswer,questionCount);
                questionarea.innerHTML=''
                Answerarea.innerHTML=''
                if(index < questionCount){
                CreateQuestion(Questionobj.question[index],questionCount);
                // handel bullets
                HandelBullets();
                clearInterval(intervalcount);
                // start countdown
                countdown(60,questionCount);
             }   
             else{
                console.log("finished");
                ShowResults(questionCount);
            } 
            }


        }
    }

    myrequest.open("Get","jsquestion.json",true);
    myrequest.send();
}
GetQuestion();
function creatbullets(num){
    countspan.innerHTML=num;
    for(let i=0; i<num; i++){
        // creat spans 
        let span=document.createElement("span");
        if(i==0){
            span.classList.add("on");
        }
        // append span in contaieer
        contanierbullets.appendChild(span);
    }
}
function CreateQuestion(obj, count){
if(index < count) 
 {
    //  console.log(obj );
//  console.log(count);
//  create h2
let headerQuestion=document.createElement("h2");
// create textnode
let text=document.createTextNode(obj.questionText);
// append to header 
headerQuestion.appendChild(text);
// append question to quize area
questionarea.appendChild(headerQuestion);

// to make answer
for(let i=0;i < obj.options.length;i++){
    // creat div 
    let DivAnswer=document.createElement("div");
    // add class Answer
    DivAnswer.className="answer"
    // create input 
    let input=document.createElement("input");
    // add type of input 
    input.type="radio";
    // add name for input 
    input.name="question";
    // add id for input 
    input.id=`answer_${i+1}`;
    if(i===0){ 
        input.checked=true;
    }
    // add dataset to input
    input.dataset.answer=obj.options[i];
    // create label 
    let label=document.createElement("label");
    // to connect to specific id 
    label.htmlFor=input.id;
    // Add text options 
    label.textContent=obj.options[i];
    // add input to div answwer
    DivAnswer.appendChild(input);
    // add label
    DivAnswer.appendChild(label);
    // add DivAnswer to container
    Answerarea.appendChild(DivAnswer);
    

}
}
}
function checkedAnswer(RAnswer,Qcount)
{
//    console.log(RAnswer) 
//    console.log(Qcount);
let answers=document.getElementsByName("question")
let choosenAnswer;
for(let i=0; i<answers.length;i++){
    if(answers[i].checked){
        choosenAnswer=answers[i].dataset.answer;
    }
}
if(RAnswer===choosenAnswer){
    rigAnswer++
}

}
function HandelBullets(){
    let AllBullets=document.querySelectorAll(".bullets .spans span")
    let ArrayBullets=Array.from(AllBullets);
    for(let i=0; i<ArrayBullets.length;i++){
        if(index===i){
            ArrayBullets[i].className="on";
        }
    }
}

function ShowResults(endcount){
    let results;
if (index===endcount) {
    questionarea.remove();
    submitbutton.remove();
    Answerarea.remove();
    bullets.remove();
    
}

if(rigAnswer>(endcount/2)&& rigAnswer<endcount){
    results=`<span>Good </span> , ${rigAnswer} from ${endcount} is good `
}
else if(rigAnswer===endcount){
    results=`<span> prefect </span> , All Answer is correct`
}
else{
    results=`<span>Bad </span> ,  ${rigAnswer} from ${endcount} is Bad`
}
testResult.innerHTML=results; 

}
    function countdown(duration,count){
        let minute,second
    if(index<count){ 
        intervalcount=setInterval(function(){
            minute=parseInt(duration/60);
            second=parseInt(duration%60);
            minute=minute<10?`0${minute}`:minute;
            second= second<10?`0${second}`:second;
            countdownElement.innerHTML=`${minute}:${second}`;
            if(--duration<0){
                clearInterval(intervalcount);
                submitbutton.click();
                // console.log("Finshed");
            }

        },1000)
    }
    }
