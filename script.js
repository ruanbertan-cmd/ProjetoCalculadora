let inputVisor = document.getElementById ("inputVisor");
let botao = document.querySelectorAll (".botao");
let numeroBotao = botao.textContent;

botao.forEach(botao => {
    botao.addEventListener("click",() => {
        inputVisor.value += botao.textContent;
    });
});