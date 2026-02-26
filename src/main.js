import './style.css'
import {getRandomQuote} from './generator'
document.querySelector('#app').innerHTML = `
  <div class='block'>
  <p class='quote__text'>Нажмите на кнопку что бы увидеть цитату</p>
  <p class='quote__author'></p>
  <button class="generate__quote">Новая цитата</button>
  </div>
`
const quoteTextElement = document.querySelector('.quote__text');
const quoteAuthorElement = document.querySelector('.quote__author');
const generateButton = document.querySelector('.generate__quote');

generateButton.addEventListener('click', () => {
  const randomQuote = getRandomQuote();
  quoteTextElement.textContent = randomQuote.text;
  quoteAuthorElement.textContent = `Автор - ${randomQuote.author}`;
});