// Filtra os tipos de resíduos no Guia Rápido
function filtrarResiduo(categoria, botaoClicado) {
  const botoes = document.querySelectorAll('.filtro-btn');
  botoes.forEach(btn => btn.classList.remove('ativo'));
  botaoClicado.classList.add('ativo');

  const itens = document.querySelectorAll('#lista-descarte li');
  itens.forEach(item => {
    if (categoria === 'todos' || item.getAttribute('data-categoria') === categoria) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Verifica e mostra o resultado do Quiz na própria página
function responderQuiz(pergunta, acertou) {
  const elementoFeedback = document.getElementById(`resposta-${pergunta}`);

  const mensagens = {
    1: {
      correto: '✅ Correto! A garrafa PET é reciclável e deve ir para o lixo seco, longe da represa.',
      errado: '❌ Incorreto. A garrafa PET pode ser reciclada! Lave rapidamente e separe no lixo seco.'
    },
    2: {
      correto: '✅ Isso mesmo! Guardar em garrafa PET e entregar em pontos de coleta protege a água da Billings.',
      errado: '❌ Nunca jogue na pia! O óleo contamina a água da Represa Billings e prejudica os peixes.'
    },
    3: {
      correto: '✅ Perfeito! Móveis e entulhos devem ser levados gratuitamente ao Ecoponto mais próximo.',
      errado: '❌ Incorreto. Descartar móveis ou entulho perto da represa polui o espaço e causa mau cheiro.'
    }
  };

  if (acertou) {
    elementoFeedback.textContent = mensagens[pergunta].correto;
    elementoFeedback.style.color = '#1b5e20';
  } else {
    elementoFeedback.textContent = mensagens[pergunta].errado;
    elementoFeedback.style.color = '#c62828';
  }
}
