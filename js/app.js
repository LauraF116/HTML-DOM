// Core variables
let count=0;
let increasePerClick= 500;
const winningScore=10000;
let entries = [];


// Refrences
const text= document.getElementById("text");
const button= document.getElementById("button0");
const resetButton= document.getElementById("buttonReset");

const textInput= document.getElementById("textInput");
const warning = document.getElementById("warning");
const saveButton = document.getElementById("saveButton");

// Events
saveButton.addEventListener("click", () =>{
storeInput();
showInput();
  // We want to save the input somewhere.
});
textInput.addEventListener("focusout", () => {
  console.log(!checkInput(textInput.value));
  //Do something IF false
  if (checkInput(textInput.value)) {
    warning.innerText = "Invalid";
  } else {
    warning.innerText = "!";
  }

});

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

function checkInput (Writesomething){
  if (Writesomething.length === 10 || Writesomething.length === 12) {
    return true;
  } else  {
    return false;
  }
}

function storeInput (){
entries.push(textInput.value);
}

function showInput (){
 entries.forEach((entry) => {
   console.log(entry);
 })
}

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



//Style
text.innerText = "Hey!";
text.style.color = "hotpink";

