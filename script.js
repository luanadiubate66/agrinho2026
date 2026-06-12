function verificarResposta(correto, mensagem) {
    const painelResultado = document.getElementById('quiz-result');
    painelResultado.style.display = "block";
    painelResultado.textContent = mensagem;

    if (correto) {
        painelResultado.className = "success";
    } else {
        painelResultado.className = "error";
    }
}