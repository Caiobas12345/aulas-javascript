console.log('Missão  iniciada!');
console.log(document);

//passo 3
const titulo = document.querySelector('#titulo');
titulo.textContent = 'Aula de DOM';
titulo.style.color = 'red';
//Passo 4
const p1 = document.querySelector('.texto');
p1.style.fontWeight = 'bold';
const textos = document.querySelectorAll('.texto');
textos.forEach( p => p.style.color = 'green');