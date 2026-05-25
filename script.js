// Controlar menú hamburguesa
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const menuDropdown = document.getElementById('menuDropdown');
    
    // Abrir/cerrar menú al pulsar botón
    menuToggle.addEventListener('click', function() {
        menuDropdown.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    menuDropdown.querySelectorAll('.menu-dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            menuDropdown.classList.remove('active');
        });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        if (!menuToggle.contains(event.target) && !menuDropdown.contains(event.target)) {
            menuDropdown.classList.remove('active');
        }
    });
});

// Validar y enviar formulario de contacto
function enviarFormulario() {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const servicio = document.getElementById("servicio").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    // Validar que todos los campos estén completos
    if (!nombre || !email || !servicio || !mensaje) {
        alert("⚠️ Completa todos los campos");
        return;
    }

    // Validar formato de email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("⚠️ Email inválido");
        return;
    }

    // Confirmación
    alert(`✅ ¡Gracias, ${nombre}! Nos contactaremos pronto.`);

    // Limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("mensaje").value = "";
    document.getElementById("servicio").selectedIndex = 0;
}
