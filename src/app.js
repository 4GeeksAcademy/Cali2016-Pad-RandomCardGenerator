import "./style.css";

let generateRandomNumber = () => {
  let numbers = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  
  let indexNumbers = Math.floor(Math.random()*numbers.length);
  return numbers[indexNumbers];
}

let generateRandomSuit = () => {
  let suits = ['heart','diamond','club','spade'];
  
  let indexSuits = Math.floor(Math.random()*suits.length);
  return suits[indexSuits];
}

window.onload = () => {
  // write your code here
  const card = document.querySelector('.card');
  const suit = generateRandomSuit();
  const number = generateRandomNumber();
  card.classList.add(suit);
  card.innerHTML = `<span class="number">${number}</span>`;
};