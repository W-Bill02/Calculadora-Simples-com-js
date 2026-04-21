let display = document.getElementById("display");
let historico = [];
let lista = document.getElementById("listaHistorico");
let caixaHistorico = document.getElementById("historico");

// GARANTIR QUE FUNCIONA
function adicionar(valor) {
  let ultimo = display.value.slice(-1);
  let operadores = ["+", "-", "*", "/"];

  // NÃO PERMITIR começar com operador
  if (display.value === "" && operadores.includes(valor)) {
    return;
  }

  // SE O ÚLTIMO FOR OPERADOR E INSERIR OUTRO → SUBSTITUI
  if (operadores.includes(ultimo) && operadores.includes(valor)) {
    display.value = display.value.slice(0, -1) + valor;
    return;
  }

  display.value += valor;
}

function limpar() {
  display.value = "";
}

function apagar() {
  display.value = display.value.slice(0, -1);
}

function calcular() {
  try {
    let expressao = display.value;

    let numeros = expressao.split(/[\+\-\*\/]/).map(Number);
    let operadores = expressao.replace(/[0-9]/g, "").split("");

    let resultado = numeros[0];

    for (let i = 0; i < operadores.length; i++) {
      let expressao = display.value;
      let operadores = ["+", "-", "*", "/"];

  // remover operador no final
  if (operadores.includes(expressao.slice(-1))) {
    expressao = expressao.slice(0, -1);
  }
  
      let op = operadores[i];
      let num = numeros[i + 1];

      if (op === "+") resultado += num;
      if (op === "-") resultado -= num;
      if (op === "*") resultado *= num;
      if (op === "/") {
        if (num === 0) {
          display.value = "Erro";
          return;
        }
        resultado /= num;
      }
    }

    historico.push(`${expressao} = ${resultado}`);
    atualizarHistorico();

    display.value = resultado;

  } catch {
    display.value = "Erro";
  }
}

// ATUALIZA HISTÓRICO
function atualizarHistorico() {
  lista.innerHTML = "";
  historico.slice(-5).reverse().forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    lista.appendChild(li);
  });
}

// MOSTRAR/ESCONDER HISTÓRICO

function toggleHistorico() {
  if (!caixaHistorico) return;
  caixaHistorico.classList.toggle("oculto");
}
// TECLADO
document.addEventListener("keydown", function(event) {
  if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
    adicionar(event.key);
  } else if (event.key === "Enter") {
    calcular();
  } else if (event.key === "Backspace") {
    apagar();
  } else if (event.key === "Escape") {
    limpar();
  }
});