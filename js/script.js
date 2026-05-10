let questions = [
{
q: "How often should you exercise?",
options: ["1 day","3-5 days","0 days"],
correct: "3-5 days"
},
{
q: "Best time to workout?",
options: ["Morning","Anytime","Never"],
correct: "Anytime"
},
{
q: "Build muscle requires?",
options: ["Training","Nothing","Only sleep"],
correct: "Training"
},
{
q: "How long should a workout session be?",
options: ["10 min","30-60 min","5 hours"],
correct: "30-60 min"
},
{
q: "What helps muscle recovery?",
options: ["Sleep","Skipping meals","No rest"],
correct: "Sleep"
},
{
q: "Best way to lose fat?",
options: ["No food","Balanced diet + exercise","Only cardio"],
correct: "Balanced diet + exercise"
},
{
q: "Water is important because?",
options: ["Hydration","No reason","Only taste"],
correct: "Hydration"
},
{
q: "How many rest days per week?",
options: ["0","1-2","7"],
correct: "1-2"
},
{
q: "Protein helps with?",
options: ["Muscle growth","Fat gain","Nothing"],
correct: "Muscle growth"
},
{
q: "Stretching improves?",
options: ["Flexibility","Nothing","Sleep only"],
correct: "Flexibility"
}
];

let current = 0;
let score = 0;

function loadQuestion(){
let q = questions[current];
document.getElementById("question").innerText = q.q;

let box = document.querySelector(".quiz-buttons");
box.innerHTML = "";

q.options.forEach(opt=>{
let btn = document.createElement("button");
btn.innerText = opt;
btn.onclick = ()=>checkAnswer(opt);
box.appendChild(btn);
});
}

function checkAnswer(ans){
let res = document.getElementById("quizResult");

if(ans === questions[current].correct){
    res.innerText = "✅ Correct!";
    score++;
} else {
    res.innerText = "❌ Wrong!";
}

current++;

setTimeout(() => {
    if(current < questions.length){
        loadQuestion();
        res.innerText = "";
    } else {
        document.getElementById("question").innerText = "Quiz Finished!";
        document.querySelector(".quiz-buttons").innerHTML = "";
        res.innerText = "🎉 Your Score: " + score + "/" + questions.length;
    }
}, 800);
}

loadQuestion();