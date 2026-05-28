document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = form.nombre.value.trim();
    const apellido = form.apellido.value.trim();
    const telefono = form.telefono.value.trim();
    const correo = form.correo.value.trim();
    const contraseña = form.contraseña.value.trim();
    const confirmar = form.confirmar.value.trim();

    if (
      !nombre ||
      !apellido ||
      !telefono ||
      !correo ||
      !contraseña ||
      !confirmar
    ) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    if (contraseña !== confirmar) {
      alert("Las contraseñas no coinciden. Intenta de nuevo.");
      return;
    }

    alert("¡Registro exitoso, ${nombre}!");
    form.reset();
  });
});