// Array con los textos que se mostrarán
const frases = [
  "Integer pretium, erat a mattis cursus.",
  "Curabitur volutpat, enim id pharetra consequat.",
  "Vestibulum vel sem ac ligula commodo tincidunt.",
];

// Referencia al elemento h2
const texto = document.getElementById("carousel-text");

// Variable para seguir la posición actual
let indice = 0;

// Función que cambia el texto con efecto
function cambiarTexto() {
  // Aplica la clase fade-out para ocultar
  texto.classList.add("fade-out");

  // Espera medio segundo y cambia el texto
  setTimeout(() => {
    indice = (indice + 1) % frases.length;
    texto.textContent = frases[indice];
    texto.classList.remove("fade-out"); // Reaparece
  }, 600);
}

// Ejecuta la función cada 2 segundos
setInterval(cambiarTexto, 2000);
