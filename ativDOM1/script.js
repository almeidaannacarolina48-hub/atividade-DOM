const titulo = document.querySelector('#titulo');
const botao = document.querySelector('#btn-mudar');
const caixa = document.querySelector('#caixa-magica');

let tamanho = 300;
// #-> id
// . -> classe
botao.addEventListener('click', () => {
    titulo.innerText = "DOM Manipulado com sucesso!";
    titulo.style.color = "purple";
    document.body.style.backgroundColor = "#f0f0f0";
});

window.addEventListener('keydown', () => {

    if (event.key === 'r') {
        caixa.style.backgroundColor = "red";
        titulo.style.color = "red";
    }

    if (event.key === 'b') {
        caixa.style.backgroundColor = "blue";
        titulo.style.color = "blue";
    }

    if (event.key === 'g') {
        caixa.style.backgroundColor = "green";
        titulo.style.color = "green";
    }
    
    if (event.key === 'Enter') {
        tamanho += 50
        caixa.style.height = tamanho + 'px';
        caixa.style.width = tamanho + 'px';
         
    }

    if (event.key === 'Shift') {
        tamanho -= 50
        caixa.style.height = tamanho + 'px';
        caixa.style.width = tamanho + 'px';
         
    }

    if (event.key === 'Backspace') {
         caixa.innerText = ""
    }

//Shift é a mesma coisa só que tamanho -= 50
//Backspace caixa.innerText = ""
console.log("Você apertou a tecla " + event.key);

});