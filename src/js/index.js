const form = document.querySelector(".contact-form");
const campos = document.querySelectorAll(".field");

// Função de validação
function validarCampo(campo) {
  const mensagem = campo.nextElementSibling;

  if (campo.value.trim() === "") {
    
    campo.classList.add("field--empty");
    campo.classList.remove("field--filled");
    mensagem.classList.add("field__error--active");
    mensagem.textContent = "campo obrigatório";

  } else {
    
    campo.classList.remove("field--empty");
    campo.classList.add("field--filled");
    mensagem.classList.remove("field__error--active");
    
  }
}

// Evento de blur para cada campo
campos.forEach((campo) => {
  
  campo.addEventListener("blur", () => {
    validarCampo(campo);
  });

});

// Evento de submit no formulário
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Valida todos os campos
  campos.forEach((campo) => {
    validarCampo(campo);
  });

});