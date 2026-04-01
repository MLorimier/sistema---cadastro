const form = document.getElementById("form");
const lista = document.getElementById("lista");

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

function salvarLocal() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function renderizar() {
  lista.innerHTML = "";

  usuarios.forEach((user, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${user.nome} - ${user.email}
      <button class="delete" onclick="deletar(${index})">X</button>
    `;
    lista.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  usuarios.push({ nome, email });

  salvarLocal();
  renderizar();

  form.reset();
});

function deletar(index) {
  usuarios.splice(index, 1);
  salvarLocal();
  renderizar();
}

renderizar();