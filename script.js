const btn = document.querySelector('button#btn');
const inputNum = document.querySelector('input#num');
const errorMsg = document.querySelector('#error-msg');

btn.addEventListener('click', gerar);

// Permite gerar a tabuada apertando "Enter"
inputNum.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        gerar();
    }
});

function gerar() {
    let numValue = inputNum.value;
    let tab = document.querySelector('ul#tab');

    // Validação: Verifica se o campo está vazio
    if (numValue.length === 0) {
        errorMsg.style.display = 'block';
        tab.innerHTML = '<li class="placeholder-msg">Digite um número acima</li>';
        inputNum.focus();
        return;
    }

    // Se passou na validação, oculta a mensagem de erro
    errorMsg.style.display = 'none';

    let num = Number(numValue);
    tab.innerHTML = '';

    // Gera a tabuada
    for (let i = 0; i <= 10; i++) {
        let item = document.createElement('li');
        
        // Estiliza o resultado usando spans para manter o alinhamento
        item.innerHTML = `<span>${num} x ${i}</span> <span>=</span> <span style="color: #00F0FF; font-weight: bold;">${num * i}</span>`;
        
        // Adiciona um delay na animação para criar um efeito cascata
        item.style.animationDelay = `${i * 0.05}s`;
        
        tab.appendChild(item);
    }
}