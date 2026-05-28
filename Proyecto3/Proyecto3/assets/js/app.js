document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const correo = form.querySelector('input[type="email"]').value.trim();
    const contraseña = form
      .querySelector('input[type="password"]')
      .value.trim();

    if (!correo || !contraseña) {
      alert("Por favor, completa ambos campos.");
      return;
    }

    if (correo === "admin@gmail.com" && contraseña === "12345") {
        alert("Inicio de sesión exitoso. ¡Bienvenido de nuevo!");

        setTimeout(() => {
            window.location.href = "producto.html";
            }, 600);
        }
 else {
      alert("Correo o contraseña incorrectos. Intenta nuevamente.");
    }
  });
});