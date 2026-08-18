const aventura = {
  0: {
    texto: "Você está na entrada de uma floresta misteriosa. O que faz?",
    imagem: "cenario-passo0.png",
    opcoes: [
      { texto: "Entrar na floresta", proximo: 1 },
      { texto: "Voltar para casa", proximo: 4 }
    ]
  },
  1: {
    texto: "Você encontra um caminho dividido. À esquerda ouve um rio, à direita vê luzes.",
    imagem: "cenario-floresta.png",
    opcoes: [
      { texto: "Seguir o rio", proximo: 2 },
      { texto: "Ir em direção às luzes", proximo: 3 }
    ]
  },
  2: {
    texto: "Você chega a um rio cristalino. Nas margens há uma ponte antiga e um barquinho abandonado. O que decide?",
    imagem: "cenario-rio.png",
    opcoes: [
      { texto: "Atravessar a ponte", proximo: 5 },
      { texto: "Usar o barquinho", proximo: 6 },
      { texto: "Voltar pelo caminho", proximo: 1 }
    ]
  },
  3: {
    texto: "As luzes revelam um acampamento abandonado. Há um baú trancado e rastros que levam mais fundo na floresta.",
    imagem: "cenario-acampamento.png",
    opcoes: [
      { texto: "Tentar abrir o baú", proximo: 7 },
      { texto: "Seguir os rastros", proximo: 8 },
      { texto: "Voltar", proximo: 1 }
    ]
  },
  4: {
    texto: "Você decide que a floresta pode esperar. Volta para casa em segurança, mas a curiosidade continua te chamando...",
    imagem: "cenario-passo4-voltar-casa.png",
    opcoes: [
      { texto: "Recomeçar a aventura", proximo: 0 },
      { texto: "Ficar em casa (fim)", proximo: 99 }
    ]
  },
  // Passos extras para os caminhos 2 e 3 funcionarem
  5: { texto: "A ponte range, mas você atravessa. Do outro lado encontra uma trilha que leva a uma clareira iluminada.", imagem: "", opcoes: [{ texto: "Continuar", proximo: 9 }] },
  6: { texto: "O barquinho leva você rio abaixo até uma pequena ilha misteriosa.", imagem: "", opcoes: [{ texto: "Explorar a ilha", proximo: 10 }] },
  7: { texto: "O baú se abre e revela um mapa antigo da Cidade Perdida!", imagem: "", opcoes: [{ texto: "Seguir o mapa", proximo: 11 }] },
  8: { texto: "Os rastros levam a uma caverna. Você escuta sons estranhos lá dentro.", imagem: "", opcoes: [{ texto: "Entrar na caverna", proximo: 12 }] },
  99: {
    texto: "Você fica em casa e a aventura termina por aqui. Quem sabe na próxima vez você entre na floresta?",
    imagem: "cenario-passo4-voltar-casa.png",
    opcoes: [
      { texto: "Jogar novamente", proximo: 0 }
    ]
  }
};

function mostrarPasso(passo) {
  const cena = aventura[passo];
  if (!cena) {
    document.getElementById("texto").textContent = "Passo não encontrado!";
    return;
  }

  document.getElementById("texto").textContent = cena.texto;
  const img = document.getElementById("cenario");
  if (cena.imagem) {
    img.src = cena.imagem;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }

  const botoesDiv = document.getElementById("botoes");
  botoesDiv.innerHTML = "";

  cena.opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.textContent = opcao.texto;
    btn.onclick = () => mostrarPasso(opcao.proximo);
    botoesDiv.appendChild(btn);
  });
}

// Inicia no passo 0
mostrarPasso(0);