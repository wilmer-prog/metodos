/* Script para manejar la funcionalidad de los menús desplegables*/
// Este script permite abrir y cerrar menús desplegables al hacer clic en los botones correspondientes.
// También cierra el menú si se hace clic fuera de él o al seleccionar una opción.
// Se utiliza para mejorar la experiencia del usuario al interactuar con los menús desplegables.
// Se ejecuta cuando el DOM está completamente cargado
// Este script se hizo aparte del script principal para mantener el código organizado y modular.
document.addEventListener('DOMContentLoaded', function() {
  // Seleccionar todos los botones de dropdown
  const dropdownBtns = document.querySelectorAll('.dropdown-btn');
  
  // Añadir event listener a cada botón
  dropdownBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      // Obtener el dropdown padre
      const dropdown = this.parentElement;
      
      // Cerrar todos los otros dropdowns
      document.querySelectorAll('.dropdown').forEach(function(drop) {
        if (drop !== dropdown) {
          drop.classList.remove('dropdown-active');
        }
      });
      
      // Alternar la clase active en el dropdown actual
      dropdown.classList.toggle('dropdown-active');
    });
  });
  
  // Cerrar dropdown cuando se hace clic en una opción
  const dropdownOptions = document.querySelectorAll('.dropdown-content button');
  dropdownOptions.forEach(function(option) {
    option.addEventListener('click', function() {
      // Cerrar el dropdown al hacer clic en una opción
      this.closest('.dropdown').classList.remove('dropdown-active');
    });
  });
  
  // Cerrar dropdowns cuando se hace clic fuera de ellos
  document.addEventListener('click', function(event) {
    if (!event.target.closest('.dropdown')) {
      document.querySelectorAll('.dropdown').forEach(function(dropdown) {
        dropdown.classList.remove('dropdown-active');
      });
    }
  });
});