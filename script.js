document.addEventListener("DOMContentLoaded", () => {
  carregarDados();
});

const cardContainer = document.querySelector(".card-container");
let dados = [];

function renderizarCards(dados) {
  for (dado of dados) {
    let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
        <h1>${dado.name}</h1>
        <p>Ano de origem: ${dado.ano}</p>
        <p>${dado.descrição}</p>
        <a href="${dado.url} " target="_blank">Saiba mais</a>
    `;
    cardContainer.appendChild(article);
  }
}
async function carregarDados() {
  const response = await fetch("data.json");
  dados = await response.json();
  console.log(dados);

  renderizarCards(dados);
}

function btnSearch() {
    const alert = document.querySelector(".alert");

  let search = document.querySelector("#inputSearch").value.toLowerCase();
  if (!search) {
    cardContainer.innerHTML = "";
    renderizarCards(dados)

    alert.style.display = "none";
  }
  else if (search) {
      let filter = dados.filter((dado) =>
        dado.name.toLowerCase().includes(search.toLowerCase()) ||
        dado.descrição.toLowerCase().includes(search.toLowerCase())
      );
      cardContainer.innerHTML = "";
      renderizarCards(filter);

      alert.style.display = "flex";
  }
}
