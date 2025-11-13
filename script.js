function iniciarjogo() {
    const numerosecreto = Math.floor(Math.random() * 10) + 1;
    let tentativas = 0;
    let acertou = false;

    alert("Tente adivinhar o número secreto entre 1 e 10!");

    while (!acertou) {
        let palpite = Number(prompt("Digite seu palpite:"));
        tentativas++;

        if (palpite === numerosecreto) {
            alert("Parabéns! Você acertou!");
            acertou = true;
        } else if (palpite < numerosecreto) {
            alert("Tente um número maior");
        } else if (palpite > numerosecreto) {
            alert("Tente um número menor");
        }

        if (tentativas === 5 && !acertou) {
            alert("O jogo acabou! Suas tentativas acabaram!");
            break;
        }
    }

    const msg = acertou
        ? `Você acertou em ${tentativas} tentativa(s)!`
        : `O número secreto era ${numerosecreto}. Você perdeu!`;

    document.getElementById("mensagem").innerText = msg;
}
