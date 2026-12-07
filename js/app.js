// Core variables
let count=0;
let increasePerClick= 500;
const winningScore=10000;

// Refrences
const text= document.getElementById("text");
const button= document.getElementById("button0");
const resetButton= document.getElementById("buttonReset");


// Events
button.addEventListener("click", () => {
changeText();
increaseNumber(increasePerClick);
updateNumber();
scoreCheck();
changeColors();
});

resetButton.addEventListener("click", () => {
resetGame();
updateNumber ();
});

button.addEventListener("mouseover", () => {
  console.log("mouseover");
})

// Functions
function increaseNumber(increment){
  count += increment;
}
function updateNumber(){
  text.innerText = count.toString();
}
function changeText(){
button.innerText = "Ouch!";
}

function scoreCheck(){
  if (count >= winningScore){
    text.innerText="You win!";
    button.disabled = true;
  }
}

function resetGame() {
  count = 0;
  button.disabled = false;
  button.innerText = "Click Me";
}

function changeColors () {

if (count >= winningScore){
    text.style.color = "red";
    }

  else if (count >= 7500){
    text.style.color = "orange";
  }
  else if (count >= 5000){
    text.style.color = "yellow";
  }
  else if (count >= 2500){
    text.style.color = "black";
  }
}

text.innerText = "Hey!";
text.style.color = "hotpink"
