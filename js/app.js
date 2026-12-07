// Core variables
let count=0;
let increasePerClick= 500;


// Refrences
const text= document.getElementById("text");
const button= document.getElementById("button0");

// Events
button.addEventListener("click", () => {
changeText();
increaseNumber(increasePerClick);
updateNumber();
});

button.addEventListener("click", () => {
  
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

text.innerText = "Hey!";
text.style.color = "hotpink"
