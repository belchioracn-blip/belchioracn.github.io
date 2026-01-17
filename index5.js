const form = document.querySelector("form");
const resp1 = document.querySelector("#pre1");
const resp2 = document.querySelector("#pre2");

let resposta = "";  //string com a resposta a ser exibida
let contas = 0;     //inicializa o contador
let total = 0       //e acumulador (variáveis globais)

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const texto = form.texto.value;
    const valor = Number(form.valor.value);

    contas++        //adiciona valores ão contador e acumulador
    total = total + valor       //ou total += valor
    resposta = resposta + texto + "-R$: " + valor.toFixed(2) + "\n";

    resp1.innerText = `${resposta}----------------------`;
    resp2.innerText = `${contas} conta(s) - Total R$: ${total.toFixed(2)}`;

    form.texto.value = "";
    form.valor.value = "";
    form.texto.focus()

    form.addEventListener("reset", () => {
         resposta = "";  //string com a resposta a ser exibida    /*
         contas = 0;     //inicializa o contador                     essas três varáveis dentro da função reset
         total = 0       //e acumulador (variáveis globais)          são para limpar os campos também no JS e não só no HTML  */

        resp1.innerText = "";
        resp2.innerText = "";
    });

});