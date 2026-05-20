const button = document.createElement('button');
const inputField = document.createElement('input');
const p = document.createElement('p');
button.innerText = 'Click Me';
document.body.appendChild(button);

button.addEventListener('click', () => {
  p.innerText = 'Clicked!';
});
button.addEventListener('click', () => {
  button.innerText = 'Clicked!';
}); 
button.addEventListener('click', () => {
  document.body.style.backgroundColor = 'lightblue';
});

document.body.appendChild(inputField);
document.body.appendChild(p);

inputField.addEventListener('input', () => {
  p.innerText = inputField.value;
});


//mouse hover effect
button.addEventListener('mouseover', () => {
  button.style.backgroundColor = 'lightgreen';
});
button.addEventListener('mouseout', () => {
  button.style.backgroundColor = '';
});

//Assignment 5: Counter Application 
// Target Elements: #inc, #dec, #count 
// Task: 
// ● Initialize a variable count with value 0. 
// ● Add event listeners to both buttons: 
// ○ Increase button: increment the count value by 1. 
// ○ Decrease button: decrement the count value by 1. 
// ● Update the displayed value accordingly. 

let count = 0;
const incButton = document.getElementById('inc');
const decButton = document.getElementById('dec');
const countDisplay = document.getElementById('count');
incButton.addEventListener('click', () => {
  count++;
  countDisplay.textContent = count;
});
decButton.addEventListener('click', () => {
  count--;
  countDisplay.textContent = count;
});
