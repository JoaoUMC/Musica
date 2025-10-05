document.getElementById('escolher').addEventListener('click', function () {
  const entrada = prompt(
    "Digite o número do seu gênero musical preferido:\n\n" +
    "1 - Rock\n" +
    "2 - Pop\n" +
    "3 - Hip Hop\n" +
    "4 - Eletrônica\n" +
    "5 - Jazz\n" +
    "6 - Clássica"
  );

  const saida = document.getElementById('resultado');

  if (entrada === null) {
    saida.textContent = "Nenhuma opção selecionada.";
    return;
  }

  const opcao = Number(entrada.trim());
  let genero;

  switch (opcao) {
    case 1: genero = "Rock"; break;
    case 2: genero = "Pop"; break;
    case 3: genero = "Hip Hop"; break;
    case 4: genero = "Eletrônica"; break;
    case 5: genero = "Jazz"; break;
    case 6: genero = "Clássica"; break;
    default:
      saida.textContent = "Opção inválida. Por favor, escolha um número entre 1 e 6.";
      return;
  }

  saida.textContent = `Seu gênero musical preferido é: ${genero}.`;
});
